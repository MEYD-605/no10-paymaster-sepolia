import { createPublicClient, http, formatEther } from 'viem';
import { sepolia } from 'viem/chains';

const poolAddress = '0x644Da211BB604B58666b8a9a2419E4F3F2aceC0A';
const rpcUrl = 'https://ethereum-sepolia-rpc.publicnode.com';

async function main() {
  console.log('🤖 Starting No.10 X Sepolia Paymaster Lab Syncer...');
  console.log(`Connecting to Sepolia RPC: ${rpcUrl}...`);

  const client = createPublicClient({
    chain: sepolia,
    transport: http(rpcUrl),
  });

  try {
    // 1. Get Chain ID
    const chainId = await client.getChainId();
    console.log(`✅ Connected successfully!`);
    console.log(`🔗 Chain ID      : ${chainId} (Sepolia Testnet)`);

    // 2. Get Block Number
    const blockNumber = await client.getBlockNumber();
    console.log(`📦 Block Number  : ${blockNumber}`);

    // 3. Get Pool Balance
    const balance = await client.getBalance({ address: poolAddress });
    console.log(`🪙 Pool Address  : ${poolAddress}`);
    console.log(`💰 Pool Balance  : ${formatEther(balance)} ETH`);

  } catch (error) {
    console.error('❌ Error connecting to Sepolia blockchain:', error);
  }
}

main();
