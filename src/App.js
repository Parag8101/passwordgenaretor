import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import 'react-toastify/dist/ReactToastify.css'; //10.0.6
import { toast, ToastContainer } from 'react-toastify';
import { LC, NC, SC, UC } from './data/PassChar';

function App() {
  let [uppercase,setuppercase]=useState(false);
  let [lowercase,setlowercase]=useState(false);
  let [number,setnumber]=useState(false);
  let [symbol,setsymbol]=useState(false);
  let [passlen,setpasslen]=useState(10);
  let [fpass,setfpass]=useState('');

  let copypass=()=>{
    navigator.clipboard.writeText(fpass) //navigator,clipboard-->object writeText-->function 
  }

  let createPassword=()=>{
    let finalpass=''
    let charSet=''
    if(uppercase||lowercase||number||symbol){
      toast("Password succesfully generated")
      if(uppercase) charSet+=UC;
      if(lowercase) charSet+=LC;
      if(number) charSet+=NC;
      if(Symbol) charSet+=SC;

      for(let i=0;i<passlen;i++){
        finalpass+=charSet.charAt(Math.floor(Math.random()*charSet.length))
      }

      setfpass(finalpass);

    }
    else{
      //alert("PLease select only one checkBoxed")
      toast.error("PLease select only one checkBoxed")
    }
  }

  return (
    <>
    <ToastContainer/>
    <div className='passwordBox'>
      <div className='head'>
        <h2>Password Generator</h2>
      </div>
      <div className='passwordBoxin'>
        <input type='text' value={fpass} readOnly/> <button onClick={copypass} >Copy</button>
      </div>
      <div className='passlength'>
        <label>Password Length</label>
        <input type='number' max={20} min={10} value={passlen} onChange={(event)=>setpasslen(event.target.value)}/>
      </div>
      <div className='passlength'>
        <label>Including UpperCase</label>
        <input type='checkbox' checked={uppercase} onChange={()=>setuppercase(!uppercase)} />
      </div>
      <div className='passlength'>
        <label>Including LowerCase</label>
        <input type='checkbox' checked={lowercase} onChange={()=>setlowercase(!lowercase)}/>
      </div>
      <div className='passlength'>
        <label>Including Number</label>
        <input type='checkbox' checked={number} onChange={()=>setnumber(!number)}/>
      </div>
      <div className='passlength'>
        <label>Including Symbols</label>
        <input type='checkbox' checked={symbol} onChange={()=>setsymbol(!symbol)}/>
      </div>
      <button className='btn' onClick={createPassword}>Generate Password</button>
    </div>
    </>
  );
}

export default App;
