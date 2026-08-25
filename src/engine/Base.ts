import { TransactionRequest } from "ethers";

export abstract class Base {
  abstract getSponsoredTransactions(): Promise<Array<TransactionRequest>>;
  abstract description(): Promise<string>;
}
