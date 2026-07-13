"use client";
import Button from "@/components/Button/page";
import Image from "next/image";
var teste = 'Hello, World!'

function handleClick() {
  alert('Botão clicado na tela principal!');
}

export default function Home() {
  return (
    <>
      {teste}
      <p>Isso é um paragrafo</p>
      <h1>Isso é um titulo</h1>
      <Button title="Clique em no outro botao" cor="#cfcf00" />
    </>
  );
}