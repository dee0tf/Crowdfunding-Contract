"use client";

import Image from "next/image";
import Link from "next/link";
import { Address } from "@scaffold-ui/components";
import type { NextPage } from "next";
import { hardhat } from "viem/chains";
import { useAccount } from "wagmi";
import { BugAntIcon, MagnifyingGlassIcon, RocketLaunchIcon } from "@heroicons/react/24/outline";
import { useTargetNetwork } from "~~/hooks/scaffold-eth";

const Home: NextPage = () => {
  const { address: connectedAddress } = useAccount();
  const { targetNetwork } = useTargetNetwork();

  return (
    <div className="flex items-center flex-col grow bg-[#0A0A0F] text-white selection:bg-cyan-500 selection:text-white">
      {/* Hero Section */}
      <div className="relative w-full overflow-hidden flex flex-col items-center justify-center pt-16 pb-24">
        {/* Abstract Background Glows */}
        <div className="absolute top-0 -left-20 w-80 h-80 bg-cyan-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 -right-20 w-80 h-80 bg-magenta-600/20 blur-[120px] rounded-full"></div>

        <div className="z-10 px-5 text-center max-w-4xl">
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-cyan-500 to-magenta-500 mb-6 group cursor-default">
            <div className="bg-[#0A0A0F] rounded-full px-4 py-1 text-sm font-medium transition-all group-hover:bg-transparent">
              <span className="bg-gradient-to-r from-cyan-400 to-magenta-400 bg-clip-text text-transparent group-hover:text-white">
                Powered by Ethereum
              </span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">
            PROPHET <br />
            <span className="bg-gradient-to-r from-cyan-400 via-white to-magenta-400 bg-clip-text text-transparent italic">
              CROWDFUNDING
            </span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            A decentralized state machine for coordinating group funding efforts. Trust the code, not the players. Smart
            rules for a transparent future.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              href="/crowdfund"
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-lg rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <RocketLaunchIcon className="h-6 w-6" />
              ENTER THE CROWDFUND
            </Link>
          </div>

          <div className="flex justify-center items-center space-x-2 py-4 px-6 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm inline-flex">
            <span className="text-slate-500 font-medium">Connected:</span>
            <Address
              address={connectedAddress}
              chain={targetNetwork}
              blockExplorerAddressLink={
                targetNetwork.id === hardhat.id ? `/blockexplorer/address/${connectedAddress}` : undefined
              }
            />
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="w-full bg-gradient-to-b from-[#0A0A0F] to-black py-20 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-cyan-500/50 transition-all group">
            <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-all">
              <BugAntIcon className="h-6 w-6 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Debug Mode</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Tinker with your smart contracts directly using our granular interaction layer.
            </p>
            <Link href="/debug" className="text-cyan-400 font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Launch Debuger <span>&rarr;</span>
            </Link>
          </div>

          {/* Card 2 */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-purple-500/50 transition-all group">
            <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-all">
              <MagnifyingGlassIcon className="h-6 w-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Chain Insights</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Track real-time transactions and state changes on your local or test network.
            </p>
            <Link
              href="/blockexplorer"
              className="text-purple-400 font-bold flex items-center gap-1 hover:gap-2 transition-all"
            >
              Open Explorer <span>&rarr;</span>
            </Link>
          </div>

          {/* Card 3 */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-magenta-500/50 transition-all group">
            <div className="w-12 h-12 bg-magenta-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-magenta-500/20 transition-all">
              <RocketLaunchIcon className="h-6 w-6 text-magenta-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">SpeedRun Ready</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Built for Challenge 1: Decentralized Staking. Ready for final shipment to Sepolia.
            </p>
            <a
              href="https://speedrunethereum.com/"
              target="_blank"
              rel="noreferrer"
              className="text-magenta-400 font-bold flex items-center gap-1 hover:gap-2 transition-all"
            >
              Visit SpeedRun <span>&rarr;</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="pb-12 pt-8 w-full border-t border-white/5 flex flex-col items-center">
        <Image
          src="/hero.png"
          width="400"
          height="120"
          alt="challenge banner"
          className="rounded-xl border border-white/10 grayscale opacity-40 mb-4"
        />
        <p className="text-slate-600 font-mono text-sm tracking-widest uppercase">Built with Scaffold-ETH 2 x Dee</p>
      </div>
    </div>
  );
};

export default Home;
