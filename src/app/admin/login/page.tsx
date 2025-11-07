'use client';
import { signIn } from 'next-auth/react';
export default function Login(){ return (<div className="container py-12"><h1 className="text-2xl font-semibold">Admin Login</h1><p className="mt-4"><button className="btn" onClick={()=>signIn()}>Sign in</button></p></div>); }
