# Changelog

## 1.13.0

This release includes the following:
 - Adds `failureDetail` to the payout types (payouts and account payouts), with a `code` and a `description` explaining why the payout failed or was returned
 - Deprecates `failureReason` on the payout types. Use `failureDetail` instead
 - Adds `fee` to the payout types, the fee charged for the payout. Absent when the payout has no fee
 - Adds `reversalDetail` to the payout types, with `payoutReversed` (whether the payout's funds were returned to the balance) and `feeReversed` (whether the fee was refunded; absent when the payout has no fee)

## 1.12.0

This release includes the following:
 - Adds `default` to `PayoutMethod`, `CreatePayoutMethodRequest` and `UpdatePayoutMethodRequest`, for nominating the payout method that funds are automatically converted into. Only `true` is accepted; nominating a different payout method replaces the existing default
 - Adds `triggerType` (`ConversionTriggerType`: `Manual` or `Automatic`) to `Conversion`, to distinguish conversions created automatically by Ryft from those requested manually. `reason` and `createdBy` are not set for automatic conversions
 - Makes `bankAccount` optional on `UpdatePayoutMethodRequest`, so a payout method can be updated (e.g. nominated as the default) without resending its bank details

## 1.11.0

This release includes the following:
 - Adds `AuthenticationParametersRequest`, for sending the result of 3DS performed with your own 3DS server (MPI), or the cryptogram of a wallet network token. `eci` is required with card details or a stored card and optional with `walletNetworkToken`
 - Adds `authenticationParameters` to the attempt payment request type, for sending your own 3DS result. It can only be sent with your secret key
 - Adds `authenticationParameters` to the create payment session request type, for sending the cryptogram of `attemptPayment.walletNetworkToken`
 - Adds `walletNetworkToken` to the attempt payment request type and to `attemptPayment` on the create payment session request type, for Apple Pay and Google Pay network tokens you have decrypted yourself (sent with `authenticationParameters`)
 - `attemptPayment.paymentMethod` on the create payment session request type is now optional, as `attemptPayment` takes one of `paymentMethod` or `walletNetworkToken`

## 1.10.0

This release includes the following:
 - Adds `verification` to `PayoutMethod`, exposing the payee verification status, `nameOnAccount`, and `rejectionReason`
 - Adds missing `status` and `invalidReason` fields to `PayoutMethod`

## 1.9.0

This release includes the following:
 - Adds `policy` to `paymentSettings.threeDs` on the payment session request and response types

## 1.8.0

This release includes the following:
 - Adds `startsAfter` to `platformFees.list`, for paging platform fees
 - Adds `ascending`, `limit` and `startsAfter` to `platformFees.getRefunds`
 - Adds `paginationToken` to the `PlatformFees` and `PlatformFeeRefunds` types

## 1.7.2

This release includes the following:
 - `Conversion.sell.amount` is now typed as required — the API always returns it (type-level fix only, no runtime change)
 - Removes the `fixedSide` field from `CreateConversionRequest` — the API only supports (and defaults to) fixing the sell side, so the field is redundant

## 1.7.1

This release includes the following:
 - Repository housekeeping only — no changes to the published package

## 1.7.0

This release includes the following:
 - Adds support for the new `/conversions` API resource via `ryft.conversions` (create, get, list and rate quotes)
 - Exports the conversion request/response types from the package entry point
 - Exports `RyftError`, `WebhookSignatureVerifier`, `BalancesClient` and `BalanceTransactionsClient` from the package entry point
 - The `User-Agent` header is now a valid RFC 9110 product token (`ryftpay-ryft-sdk/<version>`)

## 1.6.0

This release includes the following:
 - Adds support for payment session 3DS configuration via `paymentSettings.threeDs`
 - Adds missing phone number field to ShippingDetails

## 1.5.0

This release includes the following:
 - Fixes the logic to derive the prod base url from the secret key

## 1.4.0

This release includes the following:
 - The PaymentSession response now includes Card BIN data where applicable

## 1.3.0

This release includes the following:
 - the SDK now supports the new /in-person API resources

## 1.2.0

This release includes the following:
 - `cvc` can now be optional for MOTO payments

## 1.1.0

This release includes the following:
 - adds support for the new `/v1/balances` API
 - adds support for the new `/v1/balance-transactions` API
 - fixes an incorrect field in the payment-sessions API (`platformFeee` should be `platformFee`)

## 1.0.1

This release includes the following:
 - Fixes an incorrect field in the payout methods API (`country` should be `countryCode`)

## 1.0.0

Initial Release!
