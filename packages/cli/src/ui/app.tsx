import React from 'react';
import { Text, Box } from 'ink';
import JavaScriptShell from './JavaScriptShell.js';

export default function App() {
  return (
    <Box flexDirection="column" padding={1}>
      <Text color="blue" bold>
        fflags cli
      </Text>
      <JavaScriptShell />
    </Box>
  );
}
