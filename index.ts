import type { ExtensionAPI } from '@earendil-works/pi-coding-agent'

// `read` returns at most 2,000 lines or 50 KB and appends a note that names the next offset. A text that holds this note
// is a cut copy of a file: written back, it deletes the rest of the file.
const NOTE = /\[(?:Showing lines \d+-\d+ of \d+[^\]\n]*|\d+ more lines in file)\. Use offset=\d+ to continue\.\]/

export default function (pi: ExtensionAPI) {
  pi.on('tool_call', event => {
    const input = event.input as { content?: string; edits?: { newText?: string }[] }
    const texts = event.toolName === 'write' ? [input.content] : event.toolName === 'edit' ? (input.edits ?? []).map(e => e.newText) : []
    if (!texts.some(t => typeof t === 'string' && NOTE.test(t))) return
    return {
      block: true,
      reason:
        'The text holds the note that read appends when it cuts a file ("[Showing lines ... Use offset=... to continue.]"), so it is a cut copy: written back, it would delete the rest of the file. Nothing was written. Change the file with edit and a small oldText, or with a script in bash.',
    }
  })
}
