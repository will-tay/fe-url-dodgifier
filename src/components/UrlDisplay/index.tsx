import { createResource, Match, Switch } from 'solid-js';
import { fetchDodgeyUrls } from '../../api/dodgifier';

export const UrlDisplay = () => {
    const [data] = createResource(fetchDodgeyUrls)
    return (
        <Switch fallback={<div>Not Found</div>}>
        <Match when={data.state === 'pending' || data.state === 'unresolved'}>
          Loading...
        </Match>
        <Match when={data.state === 'ready'}>
          {JSON.stringify(data())}
        </Match>
        <Match when={data.state === 'errored'}>
          {JSON.stringify(data.error)}
        </Match>
      </Switch>
    )
}