import type { Component } from 'solid-js';
import { Counter } from './components/input'
import { UrlDisplay } from './components/UrlDisplay'

const App: Component = () => {
  return (
    <>
      <p class="text-4xl text-green-700 text-center py-20">Hello tailwindyy!</p>
      <UrlDisplay />
      <div><input placeholder="hola amigo" /></div>
      <Counter />
    </>
  );
};

export default App;
