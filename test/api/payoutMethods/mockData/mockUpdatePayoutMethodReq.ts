import { UpdatePayoutMethodRequest } from '../../../../src/types/payoutMethods/req';

export const mockUpdatePayoutMethodRequest = {
    "displayName": "string",
    "default": true,
    "bankAccount": {
        "bankIdType": "SortCode",
        "bankId": "string",
        "accountNumberType": "UnitedKingdom",
        "accountNumber": "string",
        "address": {
            "lineOne": "string",
            "lineTwo": "string",
            "city": "string",
            "country": "GB",
            "postalCode": "string",
            "region": "string"
        }
    }
}

export const mockUpdatePayoutMethodRequest_DefaultOnly: UpdatePayoutMethodRequest = {
    "default": true
}
