"use client";

import { useEffect, useState } from "react";
import PageHeading from "@/components/PageHeading";
import InlineNotice from "@/components/InlineNotice";

interface Profile { id:string; fullName:string; email:string; createdAt:string; }

export default function ProfileWorkspace({ initialName, initialEmail }: {initialName:string;initialEmail:string}) {
  const [profile,setProfile]=useState<Profile|null>(null);
  const [fullName,setFullName]=useState(initialName);
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState("");
  const [notice,setNotice]=useState("");

  useEffect(()=>{
    let active=true;
    fetch("/api/profile",{cache:"no-store"}).then(async r=>{const j=await r.json();if(!r.ok)throw new Error(j.message||"Unable to load profile.");return j.profile as Profile;}).then(p=>{if(active){setProfile(p);setFullName(p.fullName);}}).catch(e=>{if(active)setError(e instanceof Error?e.message:"Unable to load profile.");}).finally(()=>{if(active)setLoading(false);});
    return()=>{active=false;};
  },[]);

  async function save(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setError("");setNotice("");setSaving(true);
    try{
      const response=await fetch("/api/profile",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({fullName})});
      const result=await response.json();if(!response.ok)throw new Error(result.message||"Unable to update profile.");
      setProfile((current)=>current?{...current,...result.profile}:result.profile);setNotice("Your profile has been updated.");
    }catch(e){setError(e instanceof Error?e.message:"Unable to update profile.");}
    finally{setSaving(false);}
  }

  return <div><PageHeading eyebrow="Your account" title="Profile" description="Keep your account details current. Your financial records stay associated with your account." />
    {error&&<div className="mb-4"><InlineNotice tone="error">{error}</InlineNotice></div>}{notice&&<div className="mb-4"><InlineNotice tone="success">{notice}</InlineNotice></div>}
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <section className="rounded-2xl bg-slate-900 p-6 text-white"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-300 text-xl font-black text-emerald-950">{(profile?.fullName||initialName).split(" ").map(v=>v[0]).slice(0,2).join("").toUpperCase()}</div><h2 className="mt-5 text-xl font-bold">{profile?.fullName||initialName}</h2><p className="mt-1 text-sm text-slate-300">{profile?.email||initialEmail}</p><div className="mt-7 border-t border-white/15 pt-5"><p className="text-xs font-bold uppercase tracking-wide text-emerald-300">Account status</p><p className="mt-2 text-sm text-slate-200">Your account is protected by a signed session.</p></div></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-lg font-bold">Personal information</h2><p className="mt-1 text-sm text-slate-700">Only your display name can be changed here.</p>
        {loading?<p className="py-8 text-sm text-slate-700">Loading profile…</p>:<form onSubmit={save} className="mt-6 space-y-5"><div><label htmlFor="profile-name" className="mb-1.5 block text-sm font-semibold text-slate-700">Full name</label><input id="profile-name" required minLength={2} maxLength={80} value={fullName} onChange={e=>setFullName(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"/></div><div><label htmlFor="profile-email" className="mb-1.5 block text-sm font-semibold text-slate-700">Email address</label><input id="profile-email" value={profile?.email||initialEmail} disabled className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"/></div><button disabled={saving} className="rounded-full bg-emerald-900 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-950 disabled:opacity-60">{saving?"Saving…":"Save profile"}</button></form>}
      </section>
    </div>
  </div>;
}
