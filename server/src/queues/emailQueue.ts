import { Queue, Worker, Job } from 'bullmq';
import IORedis from 'ioredis';
import { EmailService } from '../services/emailService';
import { supabase } from '../config/supabase';
import { WebhookService } from '../services/webhookService';

const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null,
  tls: process.env.REDIS_URL?.includes('upstash.io') ? {} : undefined,
});

export const emailQueue = new Queue('email-sending', { connection });

const worker = new Worker(
  'email-sending',
  async (job: Job) => {
    const { options, userId, templateId, logId } = job.data;

    try {
      console.log(`Processing email job ${job.id} for user ${userId}`);
      
      const result = await EmailService.sendWithSMTP(options);

      // Update log to 'sent'
      await supabase
        .from('logs')
        .update({ status: 'sent', metadata: { ...job.data.metadata, messageId: result.messageId } })
        .eq('id', logId);

      // Trigger Webhook
      const { data: profile } = await supabase
        .from('profiles')
        .select('webhook_url')
        .eq('id', userId)
        .single();

      if (profile?.webhook_url) {
        await WebhookService.trigger(profile.webhook_url, 'email.sent', {
          logId,
          templateId,
          messageId: result.messageId,
        });
      }

      return result;
    } catch (error: any) {
      console.error(`Failed to send email in job ${job.id}:`, error);

      // Update log to 'failed'
      await supabase
        .from('logs')
        .update({ status: 'failed', error_message: error.message })
        .eq('id', logId);

      // Trigger Webhook for failure
      const { data: profile } = await supabase
        .from('profiles')
        .select('webhook_url')
        .eq('id', userId)
        .single();

      if (profile?.webhook_url) {
        await WebhookService.trigger(profile.webhook_url, 'email.failed', {
          logId,
          templateId,
          error: error.message,
        });
      }

      throw error;
    }
  },
  { connection }
);

worker.on('completed', (job) => {
  console.log(`Job ${job.id} completed successfully`);
});

worker.on('failed', (job, err) => {
  console.error(`Job ${job?.id} failed with error: ${err.message}`);
});
