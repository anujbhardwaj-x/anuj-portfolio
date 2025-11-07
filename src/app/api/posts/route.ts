import { NextResponse } from 'next/server';
export async function GET(){ return NextResponse.json({ posts: [] }); }
export async function POST(req){ const body=await req.json(); return NextResponse.json({ post: body }); }
