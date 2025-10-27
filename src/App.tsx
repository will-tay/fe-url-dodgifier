import type { Component } from 'solid-js';
import { MetaProvider } from '@solidjs/meta';
import { UrlDisplay } from './components/UrlDisplay'
import { Form } from './components/Form'
import { Title } from './components/Title'

const App: Component = () => {
  return (
    <MetaProvider>
      <Title>URL Dodgifier</Title>
      <div class="px-10">
        <Form />
        <p class="text-xl text-green-700 py-2 text-center">Full list of dodgey URLs</p>
        <UrlDisplay />
      </div>
    </MetaProvider>
  );
};

export default App;
