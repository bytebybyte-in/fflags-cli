import React, { useState, useCallback } from 'react';
import { Box, Text } from 'ink';
import TextInput from 'ink-text-input';

export default function JavaScriptShell() {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState<string[]>([
    'Welcome to JavaScript Shell with Vim-like interface!',
    'Type JavaScript expressions and press Enter to execute.',
    'Use :clear to clear output, :q to quit.'
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [isCommandMode, setIsCommandMode] = useState(false);

  const executeJavaScript = useCallback((code: string) => {
    try {
      const result = Function('"use strict"; return (' + code + ')')();
      return String(result);
    } catch (error) {
      return `Error: ${error instanceof Error ? error.message : String(error)}`;
    }
  }, []);

  const handleSubmit = useCallback((input: string) => {
    if (!input.trim()) return;

    if (input.startsWith(':')) {
      const command = input.slice(1);
      if (command === 'q' || command === 'quit') {
        process.exit(0);
      } else if (command === 'clear') {
        setOutput([]);
      } else if (command.startsWith('eval ')) {
        const evalCode = command.slice(5);
        const result = executeJavaScript(evalCode);
        setOutput(prev => [...prev, `> ${evalCode}`, result]);
        setHistory(prev => [evalCode, ...prev.slice(0, 99)]);
      } else {
        setOutput(prev => [...prev, `Unknown command: ${command}`]);
      }
    } else {
      const result = executeJavaScript(input);
      setOutput(prev => [...prev, `> ${input}`, result]);
      setHistory(prev => [input, ...prev.slice(0, 99)]);
    }
    
    setCode('');
  }, [executeJavaScript]);

  return (
    <Box flexDirection="column" padding={1}>
      <Box borderStyle="single" borderColor="white" flexDirection="column" padding={1}>
        <Box marginBottom={1}>
          <Text color="cyan" bold>JavaScript Shell with Vim-like Interface</Text>
          <Text color="gray"> | Commands: :clear, :q, :eval [code]</Text>
        </Box>
        
        <Box flexDirection="column" minHeight={12}>
          {output.slice(-10).map((line, index) => (
            <Text key={`output-${index}`} color={line.startsWith('>') ? 'green' : line.startsWith('Error:') ? 'red' : 'white'}>
              {line}
            </Text>
          ))}
        </Box>
        
        <Box marginTop={1} borderTop borderColor="gray" paddingTop={1}>
          <Text color="yellow">{'> '}</Text>
          <TextInput
            value={code}
            onChange={setCode}
            onSubmit={handleSubmit}
            placeholder="Enter JavaScript or :command"
          />
        </Box>
      </Box>
      
      <Box marginTop={1}>
        <Text color="gray">
          Vim-style commands: :clear (clear output), :q (quit), :eval [code] (evaluate)
        </Text>
      </Box>
    </Box>
  );
}