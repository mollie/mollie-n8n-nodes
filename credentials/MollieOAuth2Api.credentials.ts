import {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class MollieOAuth2Api implements ICredentialType {
	name = 'mollieOAuth2Api';
	extends = ['oAuth2Api'];
	displayName = 'Mollie OAuth2 API';
	documentationUrl = 'https://docs.mollie.com/reference/authentication';
	
	properties: INodeProperties[] = [
		{
			displayName: 'Grant Type',
			name: 'grantType',
			type: 'hidden',
			default: 'authorizationCode',
		},
		{
			displayName: 'Authorization URL',
			name: 'authUrl',
			type: 'hidden',
			default: 'https://www.mollie.com/oauth2/authorize',
		},
		{
			displayName: 'Access Token URL',
			name: 'accessTokenUrl',
			type: 'hidden',
			default: 'https://api.mollie.com/oauth2/tokens',
		},
		{
			displayName: 'Scope',
			name: 'scope',
			type: 'hidden',
			default: 'organizations.read profiles.read payments.read payments.write refunds.read refunds.write balances.read customers.read mandates.read subscriptions.read invoices.read settlements.read orders.read shipments.read payment-links.read payment-links.write',
		},
		{
			displayName: 'Auth URI Query Parameters',
			name: 'authQueryParameters',
			type: 'hidden',
			default: '',
		},
		{
			displayName: 'Authentication',
			name: 'authentication',
			type: 'hidden',
			default: 'body',
		},
		{
			displayName: 'Client ID',
			name: 'clientId',
			type: 'string',
			default: '',
			description: 'OAuth2 Client ID from your Mollie App. Create your app at: https://www.mollie.com/dashboard/developers/applications',
		},
		{
			displayName: 'Client Secret',
			name: 'clientSecret',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			description: 'OAuth2 Client Secret from your Mollie App',
		},
		{
			displayName: 'Test Mode',
			name: 'testMode',
			type: 'boolean',
			default: false,
			description: 'Whether to use test mode for all API requests. When enabled, only test data will be retrieved and test transactions will be created. Important: After changing this, you must reconnect the credential and refresh any dropdown fields.',
		},
	];
}