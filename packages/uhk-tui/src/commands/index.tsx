import React, { useState, useEffect } from "react";
import { Box, Text, useInput, useStdin } from "ink";
import zod from "zod";
import { readFile } from "fs/promises";
import { join } from "path";
import { KeyboardLayout } from "../components/KeyboardLayout.js";
import { UserConfiguration, LayerId } from "../types.js";

// Command options
export const options = zod.object({
  config: zod
    .string()
    .default("../docs/user-config-80.json")
    .describe("Path to UHK configuration JSON file"),
  layer: zod
    .enum(["base", "mod", "mouse", "fn", "fn2"])
    .default("base")
    .describe("Initial layer to display"),
});

type Props = {
  options: zod.infer<typeof options>;
};

const LAYER_ORDER: LayerId[] = ["base", "mod", "mouse", "fn", "fn2"];

export default function KeymapViewer({ options }: Props) {
  const [config, setConfig] = useState<UserConfiguration | null>(null);
  const [currentLayerIndex, setCurrentLayerIndex] = useState(0);
  const [currentKeymapIndex, setCurrentKeymapIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const { isRawModeSupported } = useStdin();

  // Force re-render on keymap change by using a key prop
  const renderKey = `keymap-${currentKeymapIndex}`;

  // Load configuration
  useEffect(() => {
    const loadConfig = async () => {
      try {
        const configPath = join(process.cwd(), options.config);
        const data = await readFile(configPath, "utf-8");
        const parsed = JSON.parse(data) as UserConfiguration;
        setConfig(parsed);

        // Set initial layer
        const initialIndex = LAYER_ORDER.indexOf(options.layer as LayerId);
        if (initialIndex >= 0) {
          setCurrentLayerIndex(initialIndex);
        }
      } catch (err) {
        setError(`Failed to load config: ${err}`);
      }
    };

    loadConfig();
  }, [options.config, options.layer]);

  // Handle keyboard input
  useInput((input: string, key: any) => {
    // Exit if raw mode is not supported
    if (!isRawModeSupported) {
      return;
    }

    if (input === "q" || key.escape) {
      process.exit(0);
    }

    if (input === "?") {
      setShowHelp(!showHelp);
    }

    if (key.leftArrow || input === "h") {
      setCurrentLayerIndex((prev) =>
        prev > 0 ? prev - 1 : LAYER_ORDER.length - 1,
      );
    }

    if (key.rightArrow || input === "l") {
      setCurrentLayerIndex((prev) =>
        prev < LAYER_ORDER.length - 1 ? prev + 1 : 0,
      );
    }

    if (key.upArrow || input === "k") {
      if (config && config.keymaps.length > 1) {
        setCurrentKeymapIndex((prev) =>
          prev > 0 ? prev - 1 : config.keymaps.length - 1,
        );
      }
    }

    if (key.downArrow || input === "j") {
      if (config && config.keymaps.length > 1) {
        setCurrentKeymapIndex((prev) =>
          prev < config.keymaps.length - 1 ? prev + 1 : 0,
        );
      }
    }

    // Direct layer selection
    if (input >= "1" && input <= "5") {
      const index = parseInt(input) - 1;
      if (index < LAYER_ORDER.length) {
        setCurrentLayerIndex(index);
      }
    }
  });

  if (error) {
    return (
      <Box
        flexDirection="column"
        borderStyle="round"
        borderColor="red"
        padding={1}
      >
        <Text color="red" bold>
          Error
        </Text>
        <Text>{error}</Text>
      </Box>
    );
  }

  if (!config) {
    return (
      <Box flexDirection="column" alignItems="center" justifyContent="center">
        <Text>Loading configuration...</Text>
      </Box>
    );
  }

  const currentKeymap = config.keymaps[currentKeymapIndex];
  if (!currentKeymap) {
    return <Text>No keymap found</Text>;
  }
  const currentLayerId = LAYER_ORDER[currentLayerIndex];
  const currentLayer = currentKeymap.layers.find(
    (l) => l.id === currentLayerId,
  );

  if (!currentLayer) {
    return (
      <Box
        flexDirection="column"
        borderStyle="round"
        borderColor="red"
        padding={1}
      >
        <Text color="red">Layer "{currentLayerId}" not found in keymap</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column">

      {/* Layer tabs - evenly distributed across keyboard width */}
      <Box flexDirection="column" marginBottom={1} paddingX={2}>
        {(() => {
          // Keyboard width is approximately 110 characters
          const totalWidth = 110;
          const numLayers = LAYER_ORDER.length;
          const spacing = Math.floor(totalWidth / numLayers);
          
          // Define colors for each layer
          const layerColors: Record<string, string | undefined> = {
            base: 'whiteBright',  // Bright white color
            mod: 'blue',
            mouse: 'green',
            fn: '#FF5F00',  // Orange color
            fn2: 'red'
          };
          
          // Build strings for each line
          const topParts: Array<{text: string, color?: string}> = [];
          const middleParts: Array<{text: string, color?: string, bold?: boolean, italic?: boolean}> = [];
          const bottomParts: Array<{text: string, color?: string}> = [];
          
          LAYER_ORDER.forEach((layerId, index) => {
            const isActive = index === currentLayerIndex;
            let layerName = layerId.charAt(0).toUpperCase() + layerId.slice(1);
            const layerColor = layerColors[layerId] || 'white';
            
            // Truncate layer name if too long for the available space
            const maxNameLength = spacing - 6; // Leave room for box borders and padding
            if (layerName.length > maxNameLength && maxNameLength > 0) {
              layerName = layerName.slice(0, maxNameLength);
            }
            
            const boxWidth = layerName.length + 4;
            const leftPad = Math.floor((spacing - boxWidth) / 2);
            const rightPad = spacing - boxWidth - leftPad;
            
            if (isActive) {
              // Active layer with colored box
              const topPart: any = {
                text: ' '.repeat(leftPad) + `┌${'─'.repeat(layerName.length + 2)}┐` + ' '.repeat(rightPad)
              };
              if (layerColor) topPart.color = layerColor;
              topParts.push(topPart);
              
              const middlePart: any = {
                text: ' '.repeat(leftPad) + `│ ${layerName} │` + ' '.repeat(rightPad),
                bold: true
              };
              if (layerColor) middlePart.color = layerColor;
              middleParts.push(middlePart);
              
              const bottomPart: any = {
                text: ' '.repeat(leftPad) + `└${'─'.repeat(layerName.length + 2)}┘` + ' '.repeat(rightPad)
              };
              if (layerColor) bottomPart.color = layerColor;
              bottomParts.push(bottomPart);
            } else {
              // Inactive layer - centered text only on middle line
              const textLeftPad = Math.floor((spacing - layerName.length) / 2);
              const textRightPad = spacing - layerName.length - textLeftPad;
              
              topParts.push({ text: ' '.repeat(spacing) });
              middleParts.push({
                text: ' '.repeat(textLeftPad) + layerName + ' '.repeat(textRightPad),
                color: 'blackBright',
                italic: true
              });
              bottomParts.push({ text: ' '.repeat(spacing) });
            }
          });
          
          return (
            <>
              {/* Top line */}
              <Text>
                {topParts.map((part, i) => {
                  const props: any = { key: i };
                  if (part.color) props.color = part.color;
                  return <Text {...props}>{part.text}</Text>;
                })}
              </Text>
              
              {/* Middle line */}
              <Text>
                {middleParts.map((part, i) => {
                  const props: any = { key: i };
                  if (part.color) props.color = part.color;
                  if (part.bold) props.bold = part.bold;
                  if (part.italic) props.italic = part.italic;
                  return <Text {...props}>{part.text}</Text>;
                })}
              </Text>
              
              {/* Bottom line */}
              <Text>
                {bottomParts.map((part, i) => {
                  const props: any = { key: i };
                  if (part.color) props.color = part.color;
                  return <Text {...props}>{part.text}</Text>;
                })}
              </Text>
            </>
          );
        })()}
      </Box>

      {/* Keyboard visualization */}
      <Box paddingX={2}>
        <KeyboardLayout
          key={renderKey}
          layer={currentLayer}
          hasLeftModule={true}
          hasRightModule={true}
        />
      </Box>

      {/* Footer / Help */}
      <Box borderStyle="single" borderColor="blackBright" marginTop={1} paddingX={2}>
        {showHelp ? (
          <Box flexDirection="column">
            <Text bold color="whiteBright">Keyboard Controls:</Text>
            <Text color="whiteBright"> ← / h Previous layer</Text>
            <Text color="whiteBright"> → / l Next layer</Text>
            <Text color="whiteBright"> ↑ / k Previous keymap</Text>
            <Text color="whiteBright"> ↓ / j Next keymap</Text>
            <Text color="whiteBright"> 1-5 Jump to layer</Text>
            <Text color="whiteBright"> ? Toggle help</Text>
            <Text color="whiteBright"> q / ESC Quit</Text>
          </Box>
        ) : (
          <Text color="whiteBright">
            {currentKeymap.description || currentKeymap.name}{" "}
            <Text color="#FF5F00">[Press ? for help]</Text>
          </Text>
        )}
      </Box>

      {/* Status bar */}
      <Box paddingX={2} marginTop={1}>
        <Text color="whiteBright">
          Keymap {currentKeymapIndex + 1}/{config.keymaps.length} ({currentKeymap.name}) | Layer{" "}
          {currentLayerIndex + 1}/{LAYER_ORDER.length}
        </Text>
      </Box>
    </Box>
  );
}

