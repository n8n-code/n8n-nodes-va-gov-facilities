import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { facilitiesDescription } from './resources/facilities';

export class VaGovFacilities implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'va-gov-facilities',
		name: 'N8nDevVaGovFacilities',
		icon: { light: 'file:./va-gov-facilities.png', dark: 'file:./va-gov-facilities.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Background',
		defaults: { name: 'va-gov-facilities' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevVaGovFacilitiesApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Facilities",
					"value": "Facilities",
					"description": "VA Facilities API"
				}
			],
			"default": ""
		},
		...facilitiesDescription
		],
	};
}
