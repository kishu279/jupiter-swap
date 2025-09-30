import { swap } from "./swap";

console.log("Inititating a swap : ");

const usdcMint = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
const solMint = "So11111111111111111111111111111111111111112";
const amount = 1000000;

function main(){
    // swap()
    swap(usdcMint, solMint, amount);
}

main();