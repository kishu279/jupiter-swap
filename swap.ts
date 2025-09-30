import { Connection, Keypair, VersionedTransaction } from "@solana/web3.js";
import axios from "axios";
import bs58 from "bs58";
import { version } from "bun";

const JUP_URL = "https://lite-api.jup.ag";
const slippage = 0.1;

const private_key = process.env.PRIVATE_KEY || "";

export async function swap(
  inputMint: String,
  outputMint: String,
  amount: Number
) {
  // create a connection to the Solana devnet
  const connection = new Connection(
    "https://api.mainnet-beta.solana.com",
    "confirmed"
  );

  const keyPair = Keypair.fromSecretKey(bs58.decode(private_key));

  let quoteConfig = {
    method: "get",
    maxBodyLength: Infinity,
    url: `${JUP_URL}/swap/v1/quote?inputMint=${inputMint}&outputMint=${outputMint}&amount=${amount}&slippageB=${slippage}`,
    headers: {
      Accept: "application/json",
    },
  };

  const response = await axios.request(quoteConfig);
  // console.log(response.data);

  const usdcDecimals = 6;
  const solDecimals = 9;

  // const inAmount = Number(response.data.inAmount) / 10 ** usdcDecimals;
  // const outAmount = Number(response.data.outAmount) / 10 ** solDecimals;

  // console.log("Swapping ", inAmount, " USDC for ", outAmount, " SOL");

  const swapConfigData = {
    userPublicKey: keyPair.publicKey.toBase58(),
    quoteResponse: response.data, // ✅ wrap it here!
  };

  // send the transaction
  let swapConfig = {
    method: "post",
    maxBodyLength: Infinity,
    url: "https://lite-api.jup.ag/swap/v1/swap",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    data: JSON.stringify(swapConfigData),
  };

  const swapResponse = await axios.request(swapConfig);

  // create a transaction
  const tx = VersionedTransaction.deserialize(
    Buffer.from(swapResponse.data.swapTransaction, "base64")
  );

  tx.sign([keyPair]);

  const txid = await connection.sendTransaction(tx, { skipPreflight: true });

  console.log("Transaction ID: ", txid);

  return txid;
}
