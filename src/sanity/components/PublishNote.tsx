import { Card, Stack, Text } from '@sanity/ui'
import type { InputProps } from 'sanity'
import { choreographingScienceTypes } from '../schemaTypes'

/**
 * One note at the top of every document, saying the one thing the editor
 * doesn't say for itself: nothing reaches the site until Publish is pressed,
 * and then the site takes a moment to rebuild.
 */
export function PublishNote(props: InputProps) {
  // Every field is an input; only the document's own form gets the note
  if (props.id !== 'root') return props.renderDefault(props)

  const site = choreographingScienceTypes.includes(props.schemaType.name)
    ? 'the Choreographing Science site'
    : 'laurenvogelstein.com'

  return (
    <Stack gap={6}>
      <Card padding={4} radius={3} tone="primary" border>
        <Text size={1}>
          Your changes save as you type, but visitors don't see them yet. When you're ready, press{' '}
          <strong>Publish</strong> (bottom right) to put them on {site}. The site updates a couple of
          minutes later.
        </Text>
      </Card>
      {props.renderDefault(props)}
    </Stack>
  )
}
