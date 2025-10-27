import { createSignal } from 'solid-js'
import { createForm, required } from '@modular-forms/solid';
import { TextInput } from './Input'
import { ColorButton as Button } from './Button'

type URLForm = {
  url: string;
}

export function Form() {
  const [count, setCount] = createSignal(0);
  const [UrlForm, { Form, Field}] = createForm<URLForm>()
  const inputHandler = (data) => {
    console.log(data.target.value)
  }
  const submitForm = (data) => {
    console.log(data)
  }
  return (
    <div class="py-10">
      {/* <form use:formSubmit={submitForm}><input placeholder="hola amigo" onInput={inputHandler}/></form> */}
      <Form onSubmit={submitForm}>
        <Field name="url" type="string" validate={[
              required('Enter a URL to dodgify!')
            ]}>
          {(field, props) => <TextInput {...props} type="text" label={'Url to dodgify'} required value={field.value} error={field.error}/>}
        </Field>
        <div class="py-10">
          <Button type="submit" label={'DODGIFY!'} color={'green'}></Button>
        </div>
      </Form>
    </div>
  );
}