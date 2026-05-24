import { useState } from 'react';
import LogForm from '../components/LogForm';
import { saveLog } from '../services/storage';

export default function NewLog() { const [msg,setMsg]=useState(''); const onSave=(f)=>{saveLog(f); setMsg('Log saved successfully.');}; return <main className="page"><LogForm onSave={onSave} />{msg && <p className="success-box">{msg}</p>}</main>; }
