'use client';
import { useState } from "react";


export default function Button(props: { title: string, cor?: string, onClick?: () => void }) {
  const [buttonColor, setButtonColor] = useState(props.cor ? props.cor : 'transparent');


  return (
  <button
    style={{ width: '10%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '100%', backgroundColor: buttonColor }}
    onClick = { () => { setButtonColor('#9900ff') }}>
    {props.title}
  </button>)
}