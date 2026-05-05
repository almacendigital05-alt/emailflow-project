import axios from 'axios';

export class WebhookService {
  static async trigger(url: string, event: string, data: any) {
    try {
      await axios.post(url, {
        event,
        data,
        timestamp: new Date().toISOString(),
      });
      console.log(`Webhook triggered: ${event} to ${url}`);
    } catch (error: any) {
      console.error(`Webhook failed: ${error.message}`);
    }
  }
}
