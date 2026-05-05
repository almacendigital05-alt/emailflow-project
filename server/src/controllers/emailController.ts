import { Request, Response } from 'express';
import { supabase } from '../config/supabase';
import { EmailService } from '../services/emailService';
import { emailQueue } from '../queues/emailQueue';

export const sendEmail = async (req: Request, res: Response) => {
  const { public_key, service_id, template_id, template_params } = req.body;
  const origin = req.get('origin') || req.get('referer');

  if (!public_key || !service_id || !template_id) {
    return res.status(400).json({ error: 'Faltan parámetros requeridos' });
  }

  try {
    // 1. Validate Public Key and User
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('public_key', public_key)
      .single();

    if (profileError || !profile) {
      return res.status(401).json({ error: 'Clave pública inválida' });
    }

    // 2. Domain Whitelist Check
    const { data: whitelist, error: whitelistError } = await supabase
      .from('whitelists')
      .select('*')
      .eq('user_id', profile.id);

    if (whitelist && whitelist.length > 0) {
      const isAllowed = whitelist.some(w => origin?.includes(w.domain));
      if (!isAllowed) {
        return res.status(403).json({ error: 'Dominio no permitido (no está en la lista blanca)' });
      }
    }

    // 3. Fetch Service and Template
    const { data: service, error: serviceError } = await supabase
      .from('services')
      .select('*')
      .eq('service_id', service_id)
      .eq('user_id', profile.id)
      .single();

    const { data: template, error: templateError } = await supabase
      .from('templates')
      .select('*')
      .eq('template_id', template_id)
      .eq('user_id', profile.id)
      .single();

    if (serviceError || !service || templateError || !template) {
      return res.status(404).json({ error: 'Servicio o Plantilla no encontrados' });
    }

    // 4. Create Initial Log Entry
    const { data: logEntry, error: logError } = await supabase
      .from('logs')
      .insert({
        user_id: profile.id,
        template_id: template.id,
        status: 'pending', // Use a 'pending' or 'queued' status
        metadata: { origin, ip: req.ip },
      })
      .select()
      .single();

    if (logError || !logEntry) {
      throw new Error('Error al crear el registro de actividad');
    }

    // 5. Add to Queue
    const job = await emailQueue.add('send-email', {
      userId: profile.id,
      templateId: template.id,
      logId: logEntry.id,
      metadata: { origin, ip: req.ip },
      options: {
        to: template_params.to || profile.email,
        subject: template.subject,
        templateBody: template.body,
        variables: template_params,
        smtpConfig: service.credentials,
      }
    });

    return res.json({ success: true, message: 'Correo en cola para envío', jobId: job.id });

  } catch (error: any) {
    console.error('Error al enviar correo:', error);
    
    // Log failure
    // We would need the user_id and template_id here too if they were found
    
    return res.status(500).json({ error: 'Error al enviar el correo', details: error.message });
  }
};
