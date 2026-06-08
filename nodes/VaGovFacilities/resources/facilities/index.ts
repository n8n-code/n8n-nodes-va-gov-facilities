import type { INodeProperties } from 'n8n-workflow';

export const facilitiesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					]
				}
			},
			"options": [
				{
					"name": "Get Facilities By Location",
					"value": "Get Facilities By Location",
					"action": "Query facilities by location or IDs, with optional filters",
					"description": "Query facilities by bounding box, latitude and longitude, state, visn, or zip code. Bounding box is specified as four `bbox[]` parameters, long1, lat1, long2, lat2. (Relative order is unimportant.)\n\nA query by latitude and longitude returns all facilities in the system, sorted by distance from that location.\n\nAll location queries support filtering by facility type, available services, and mobile status.\n\nOne can also retrieve facilities by ID using a comma-separated list like `?ids=id1,id2`. When requesting multiple facilities by ID, the API will return as many results as it can find matches for, omitting IDs where there is no match. It will not return an HTTP error code if it is unable to match a requested ID. Clients may supply IDs up to the limit their HTTP client enforces for URI path lengths. (Usually 2048 characters.)\n\nResults are paginated. JSON responses include pagination information in the standard JSON API \"links\" and \"meta\" elements. \n\n### Parameter combinations\nYou may optionally specify `page` and `per_page` with any query. You must specify one of the following parameter combinations: \n\n- `bbox[]`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n- `ids`\n\n- `lat` and `long`, with the option of any combination of `ids`, `type`, `services[]`, or `mobile`\n\n- `state`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n- `visn`\n\n- `zip`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n Invalid combinations will return `400 Bad Request`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/facilities"
						}
					}
				},
				{
					"name": "Get All Facilities",
					"value": "Get All Facilities",
					"action": "Bulk download information for all facilities",
					"description": "Retrieve all available facilities in a single operation, formatted as either a GeoJSON FeatureCollection or as a CSV. Due to the complexity of the facility resource type, the CSV response contains a subset of available facility data - specifically it omits the available services, patient satisfaction, and patient wait time data.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/facilities/all"
						}
					}
				},
				{
					"name": "Get Facility By Id",
					"value": "Get Facility By Id",
					"action": "Retrieve a specific facility by ID",
					"description": "Retrieve a specific facility by ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/facilities/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Facility Ids",
					"value": "Get Facility Ids",
					"action": "Bulk download of all facility IDs",
					"description": "Retrieves all available facility IDs only",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ids"
						}
					}
				},
				{
					"name": "Get Nearby Facilities",
					"value": "Get Nearby Facilities",
					"action": "Retrieve all VA health facilities reachable by driving within the specified time period",
					"description": "Retrieve all VA health facilities that are located within a specified drive time from a specified location based on address (`street_address`, `city`, `state`, and `zip`) or coordinates (`lat` and `lng`). Optional filter parameters include `drive_time` and `services[]`. \n\nResults of this operation are paginated. Responses include pagination information in the standard JSON API \"links\" and \"meta\" elements. \n\nThe \"attributes\" element has information about the drive-time band that contains the requested location for each facility in the response. The values of `min_time` and `max_time` are in minutes. For example, a facility returned with a matched `min_time` of 10 and `max_time` of 20 is a 10 to 20 minute drive from the requested location.\n\nTo retrieve full details for nearby facilities, see the documentation for `/facilities?ids`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/nearby"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /facilities",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"description": "List of comma-separated facility IDs to retrieve in a single request. Can be combined with lat and long parameters to retrieve facilities sorted by distance from a location.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ids",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Zip",
			"name": "zip",
			"description": "Zip code to search for facilities. More detailed zip codes can be passed in, but only the first five digits are used to determine facilities to return.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "State in which to search for facilities. Except in rare cases, this is two characters.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Lat",
			"name": "lat",
			"description": "Latitude of point to search for facilities, in WGS84 coordinate reference system.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "lat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Long",
			"name": "long",
			"description": "Longitude of point to search for facilities, in WGS84 coordinate reference system.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "long",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Bbox",
			"name": "bbox%5B%5D",
			"description": "Bounding box (longitude, latitude, longitude, latitude) within which facilities will be returned. (WGS84 coordinate reference system)",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "bbox[]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Visn",
			"name": "visn",
			"description": "VISN search of matching facilities.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "visn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "Optional facility type search filter",
			"default": "health",
			"type": "options",
			"options": [
				{
					"name": "Health",
					"value": "health"
				},
				{
					"name": "Cemetery",
					"value": "cemetery"
				},
				{
					"name": "Benefits",
					"value": "benefits"
				},
				{
					"name": "Vet Center",
					"value": "vet_center"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Services",
			"name": "services%5B%5D",
			"description": "Optional facility service search filter",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "services[]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Mobile",
			"name": "mobile",
			"description": "Optional facility mobile search filter",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "mobile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Page of results to return per paginated response.",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "per_page",
			"description": "Number of results to return per paginated response.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "per_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "Apikey",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apikey (header: apikey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"apikey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facilities By Location"
					]
				}
			}
		},
		{
			"displayName": "GET /facilities/all",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get All Facilities"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "Accept",
			"required": true,
			"default": "application/geo+json",
			"type": "options",
			"options": [
				{
					"name": "Application Geo Json",
					"value": "application/geo+json"
				},
				{
					"name": "Application Vnd Geo Json",
					"value": "application/vnd.geo+json"
				},
				{
					"name": "Text Csv",
					"value": "text/csv"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get All Facilities"
					]
				}
			}
		},
		{
			"displayName": "Apikey",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apikey (header: apikey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"apikey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get All Facilities"
					]
				}
			}
		},
		{
			"displayName": "GET /facilities/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facility By Id"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"required": true,
			"description": "Facility ID, in the form `<prefix>_<station>`, where prefix is one of \"vha\", \"vba\", \"nca\", or \"vc\", for health facility, benefits, cemetery, or vet center, respectively.",
			"default": "vha_688",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facility By Id"
					]
				}
			}
		},
		{
			"displayName": "Apikey",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apikey (header: apikey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"apikey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facility By Id"
					]
				}
			}
		},
		{
			"displayName": "GET /ids",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facility Ids"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "Optional facility type search filter",
			"default": "health",
			"type": "options",
			"options": [
				{
					"name": "Health",
					"value": "health"
				},
				{
					"name": "Cemetery",
					"value": "cemetery"
				},
				{
					"name": "Benefits",
					"value": "benefits"
				},
				{
					"name": "Vet Center",
					"value": "vet_center"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facility Ids"
					]
				}
			}
		},
		{
			"displayName": "Apikey",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apikey (header: apikey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"apikey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Facility Ids"
					]
				}
			}
		},
		{
			"displayName": "GET /nearby",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "Street Address",
			"name": "street_address",
			"description": "Street address of the location from which drive time will be calculated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "street_address",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "City",
			"name": "city",
			"description": "City of the location from which drive time will be calculated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "city",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "Two character state code of the location from which drive time will be calculated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "Zip",
			"name": "zip",
			"description": "Zip code of the location from which drive time will be calculated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "Lat",
			"name": "lat",
			"description": "Latitude of the location from which drive time will be calculated.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "lat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "Lng",
			"name": "lng",
			"description": "Longitude of the location from which drive time will be calculated.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "lng",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "Drive Time",
			"name": "drive_time",
			"description": "Filter to only include facilities that are within the specified number of drive time minutes from the requested location.",
			"default": 90,
			"type": "options",
			"options": [
				{
					"name": "10",
					"value": 10
				},
				{
					"name": "20",
					"value": 20
				},
				{
					"name": "30",
					"value": 30
				},
				{
					"name": "40",
					"value": 40
				},
				{
					"name": "50",
					"value": 50
				},
				{
					"name": "60",
					"value": 60
				},
				{
					"name": "70",
					"value": 70
				},
				{
					"name": "80",
					"value": 80
				},
				{
					"name": "90",
					"value": 90
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "drive_time",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "Services",
			"name": "services%5B%5D",
			"description": "Optional facility service search filter",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "services[]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Page of results to return per paginated response.",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "per_page",
			"description": "Number of results to return per paginated response.",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "per_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
		{
			"displayName": "Apikey",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "API key for apikey (header: apikey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"apikey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facilities"
					],
					"operation": [
						"Get Nearby Facilities"
					]
				}
			}
		},
];
