import { Text, View } from 'react-native';
import type { ReactNode } from 'react';

interface MarkdownTextProps {
  content: string;
}

export default function MarkdownText({ content }: MarkdownTextProps) {
  const lines = content.split('\n');
  const rendered: ReactNode[] = [];
  let codeLines: string[] = [];
  let codeLanguage = '';
  let inCodeBlock = false;

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      if (inCodeBlock) {
        rendered.push(
          <View key={`code-${index}`} style={styles.codeBlock}>
            {codeLanguage ? <Text style={styles.codeLanguage}>{codeLanguage}</Text> : null}
            <Text selectable style={styles.codeText}>{codeLines.join('\n')}</Text>
          </View>,
        );
        codeLines = [];
        codeLanguage = '';
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
        codeLanguage = trimmed.slice(3).trim();
      }
      return;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      return;
    }

    if (!trimmed) {
      rendered.push(<View key={`space-${index}`} style={styles.paragraphSpace} />);
      return;
    }

    const heading = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const style = heading[1].length <= 2 ? styles.heading1 : heading[1].length <= 4 ? styles.heading2 : styles.heading3;
      rendered.push(<Text key={`heading-${index}`} style={style}>{renderInline(heading[2], `h-${index}`)}</Text>);
      return;
    }

    const bullet = trimmed.match(/^(?:[-*+]\s+)(.+)$/);
    if (bullet) {
      rendered.push(
        <View key={`bullet-${index}`} style={styles.listRow}>
          <Text style={styles.listMarker}>•</Text>
          <Text style={styles.body}>{renderInline(bullet[1], `b-${index}`)}</Text>
        </View>,
      );
      return;
    }

    const numbered = trimmed.match(/^(\d+)[.)]\s+(.+)$/);
    if (numbered) {
      rendered.push(
        <View key={`number-${index}`} style={styles.listRow}>
          <Text style={styles.listMarker}>{numbered[1]}.</Text>
          <Text style={styles.body}>{renderInline(numbered[2], `n-${index}`)}</Text>
        </View>,
      );
      return;
    }

    if (trimmed.startsWith('> ')) {
      rendered.push(
        <Text key={`quote-${index}`} style={styles.quote}>
          {renderInline(trimmed.slice(2), `q-${index}`)}
        </Text>,
      );
      return;
    }

    rendered.push(<Text key={`body-${index}`} style={styles.body}>{renderInline(trimmed, `p-${index}`)}</Text>);
  });

  if (inCodeBlock) {
    rendered.push(
      <View key="code-unclosed" style={styles.codeBlock}>
        {codeLanguage ? <Text style={styles.codeLanguage}>{codeLanguage}</Text> : null}
        <Text selectable style={styles.codeText}>{codeLines.join('\n')}</Text>
      </View>,
    );
  }

  return <View>{rendered}</View>;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|_[^_]+_)/g);

  return tokens.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <Text key={`${keyPrefix}-${index}`} style={styles.inlineCode}>
          {part.slice(1, -1)}
        </Text>
      );
    }

    if ((part.startsWith('**') && part.endsWith('**')) || (part.startsWith('__') && part.endsWith('__'))) {
      return <Text key={`${keyPrefix}-${index}`} style={styles.bold}>{part.slice(2, -2)}</Text>;
    }

    if ((part.startsWith('*') && part.endsWith('*')) || (part.startsWith('_') && part.endsWith('_'))) {
      return <Text key={`${keyPrefix}-${index}`} style={styles.italic}>{part.slice(1, -1)}</Text>;
    }

    return <Text key={`${keyPrefix}-${index}`}>{part}</Text>;
  });
}

const styles = {
  body: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 15,
    lineHeight: 22,
    color: '#2E1470',
  },

  bold: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    color: '#2E1470',
  },

  italic: {
    fontStyle: 'italic' as const,
  },

  inlineCode: {
    fontFamily: 'monospace',
    fontSize: 13,
    color: '#4C2A9E',
    backgroundColor: '#F3EEFF',
  },

  codeBlock: {
    marginVertical: 6,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#21163B',
  },

  codeLanguage: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 11,
    color: '#C4B5FD',
    marginBottom: 8,
    textTransform: 'uppercase' as const,
  },

  codeText: {
    fontFamily: 'monospace',
    fontSize: 13,
    lineHeight: 19,
    color: '#F8FAFC',
  },

  paragraphSpace: {
    height: 8,
  },

  listRow: {
    flexDirection: 'row' as const,
    alignItems: 'flex-start' as const,
    gap: 7,
  },

  listMarker: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 15,
    lineHeight: 22,
    color: '#6D3FD9',
  },

  quote: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 15,
    lineHeight: 22,
    color: '#6D3FD9',
    borderLeftWidth: 3,
    borderLeftColor: '#8B5CF6',
    paddingLeft: 10,
  },

  heading1: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 20,
    lineHeight: 28,
    color: '#2E1470',
    marginBottom: 6,
  },

  heading2: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 18,
    lineHeight: 25,
    color: '#2E1470',
    marginBottom: 5,
  },

  heading3: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 16,
    lineHeight: 23,
    color: '#2E1470',
    marginBottom: 4,
  },
};