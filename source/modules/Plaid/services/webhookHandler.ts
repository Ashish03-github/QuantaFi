/**
 * Webhook Handler Service
 * Processes Plaid webhook notifications for real-time updates
 * Handles: ITEM_LOGIN_REQUIRED, TRANSACTIONS_REMOVED, ERROR, etc.
 */

import {
  WebhookPayload,
  WebhookProcessingResult,
  WebhookType,
  PlaidError,
} from '../types';

export class PlaidWebhookHandler {
  /**
   * Process incoming webhook from Plaid
   */
  static async processWebhook(
    payload: WebhookPayload,
  ): Promise<WebhookProcessingResult> {
    const {webhook_type, webhook_code, item_id, error} = payload;

    console.log(`[Plaid Webhook] Type: ${webhook_type}, Code: ${webhook_code}, Item: ${item_id}`);

    switch (webhook_type) {
      case 'ITEM_LOGIN_REQUIRED':
        return this.handleItemLoginRequired(payload);

      case 'TRANSACTIONS_REMOVED':
        return this.handleTransactionsRemoved(payload);

      case 'ERROR':
        return this.handleError(payload);

      case 'PENDING_EXPIRATION':
        return this.handlePendingExpiration(payload);

      case 'USER_PERMISSION_REVOKED':
        return this.handleUserPermissionRevoked(payload);

      case 'SYNC_UPDATES_AVAILABLE':
        return this.handleSyncUpdatesAvailable(payload);

      case 'DEFAULT_UPDATE':
        return this.handleDefaultUpdate(payload);

      default:
        return {
          processed: false,
          action: 'none',
          message: `Unknown webhook type: ${webhook_type}`,
          itemsAffected: [item_id],
        };
    }
  }

  /**
   * Handle ITEM_LOGIN_REQUIRED webhook
   * User needs to reconnect their bank account
   */
  private static async handleItemLoginRequired(
    payload: WebhookPayload,
  ): Promise<WebhookProcessingResult> {
    const {item_id, error} = payload;

    // Trigger reconnection notification
    this.notifyReconnectionRequired(item_id, error);

    // Update item status in database/state
    // await updateItemStatus(item_id, 'disconnected', 'login_required');

    return {
      processed: true,
      action: 'reconnect',
      message: 'Item requires user reconnection',
      itemsAffected: [item_id],
    };
  }

  /**
   * Handle TRANSACTIONS_REMOVED webhook
   * Transactions have been removed and need to be deleted locally
   */
  private static async handleTransactionsRemoved(
    payload: WebhookPayload,
  ): Promise<WebhookProcessingResult> {
    const {item_id, removed_transactions = []} = payload;

    if (removed_transactions.length > 0) {
      // Delete removed transactions from local database
      // await deleteTransactions(removed_transactions);

      console.log(`[Plaid Webhook] ${removed_transactions.length} transactions removed for item: ${item_id}`);
    }

    return {
      processed: true,
      action: 'update',
      message: `${removed_transactions.length} transaction(s) removed`,
      itemsAffected: [item_id],
    };
  }

  /**
   * Handle ERROR webhook
   * General error occurred with the item
   */
  private static async handleError(
    payload: WebhookPayload,
  ): Promise<WebhookProcessingResult> {
    const {item_id, error} = payload;

    console.error(`[Plaid Webhook] Error for item ${item_id}:`, error);

    // Update item status with error
    // await updateItemStatus(item_id, 'error', error?.error_code);

    // Notify user about the error
    this.notifyError(item_id, error);

    return {
      processed: true,
      action: 'notify',
      message: error?.error_message || 'An error occurred',
      itemsAffected: [item_id],
    };
  }

  /**
   * Handle PENDING_EXPIRATION webhook
   * Item's access consent is expiring soon
   */
  private static async handlePendingExpiration(
    payload: WebhookPayload,
  ): Promise<WebhookProcessingResult> {
    const {item_id} = payload;

    // Notify user to reconnect before expiration
    this.notifyPendingExpiration(item_id);

    return {
      processed: true,
      action: 'notify',
      message: 'Item access will expire soon',
      itemsAffected: [item_id],
    };
  }

  /**
   * Handle USER_PERMISSION_REVOKED webhook
   * User revoked access through their bank
   */
  private static async handleUserPermissionRevoked(
    payload: WebhookPayload,
  ): Promise<WebhookProcessingResult> {
    const {item_id} = payload;

    // Update item status to disconnected
    // await updateItemStatus(item_id, 'disconnected', 'permission_revoked');

    // Notify user
    this.notifyPermissionRevoked(item_id);

    return {
      processed: true,
      action: 'update',
      message: 'User revoked bank access',
      itemsAffected: [item_id],
    };
  }

  /**
   * Handle SYNC_UPDATES_AVAILABLE webhook
   * New transaction data is available to sync
   */
  private static async handleSyncUpdatesAvailable(
    payload: WebhookPayload,
  ): Promise<WebhookProcessingResult> {
    const {item_id, new_transactions = 0} = payload;

    // Trigger automatic sync if configured
    // await triggerAutoSync(item_id);

    console.log(`[Plaid Webhook] ${new_transactions} new transaction(s) available for item: ${item_id}`);

    return {
      processed: true,
      action: 'sync',
      message: `${new_transactions} new transaction(s) available`,
      itemsAffected: [item_id],
    };
  }

  /**
   * Handle DEFAULT_UPDATE webhook
   * General update notification
   */
  private static async handleDefaultUpdate(
    payload: WebhookPayload,
  ): Promise<WebhookProcessingResult> {
    const {item_id} = payload;

    return {
      processed: true,
      action: 'update',
      message: 'Item updated',
      itemsAffected: [item_id],
    };
  }

  /**
   * Verify webhook signature (implement based on Plaid docs)
   */
  static verifyWebhookSignature(
    payload: string,
    signature: string,
    secret: string,
  ): boolean {
    // TODO: Implement signature verification using crypto
    // This is a placeholder - implement proper JWT verification
    // Reference: https://plaid.com/docs/api/webhooks/webhook-verification/

    try {
      // const crypto = require('crypto');
      // const expectedSignature = crypto
      //   .createHmac('sha256', secret)
      //   .update(payload)
      //   .digest('hex');
      // return signature === expectedSignature;

      return true; // Placeholder
    } catch (error) {
      console.error('[Plaid Webhook] Signature verification failed:', error);
      return false;
    }
  }

  /**
   * Notification helpers (implement based on your notification system)
   */
  private static notifyReconnectionRequired(itemId: string, error?: any) {
    // TODO: Implement notification
    // - Push notification
    // - In-app notification
    // - Update UI state
    console.log(`[Notification] Reconnection required for item: ${itemId}`);
  }

  private static notifyError(itemId: string, error?: any) {
    console.log(`[Notification] Error for item: ${itemId}`, error);
  }

  private static notifyPendingExpiration(itemId: string) {
    console.log(`[Notification] Access expiring soon for item: ${itemId}`);
  }

  private static notifyPermissionRevoked(itemId: string) {
    console.log(`[Notification] Permission revoked for item: ${itemId}`);
  }

  /**
   * Get webhook endpoint URL
   */
  static getWebhookUrl(): string {
    // Return your webhook endpoint URL
    // This should be configured in your environment
    const baseUrl = process.env.API_BASE_URL || 'https://api.yourapp.com';
    return `${baseUrl}/webhooks/plaid`;
  }

  /**
   * Process batch of webhooks
   */
  static async processBatch(
    webhooks: WebhookPayload[],
  ): Promise<WebhookProcessingResult[]> {
    const results: WebhookProcessingResult[] = [];

    for (const webhook of webhooks) {
      try {
        const result = await this.processWebhook(webhook);
        results.push(result);
      } catch (error: any) {
        console.error(`[Plaid Webhook] Error processing webhook:`, error);
        results.push({
          processed: false,
          action: 'none',
          message: `Error: ${error.message}`,
          itemsAffected: [webhook.item_id],
        });
      }
    }

    return results;
  }
}

export default PlaidWebhookHandler;

