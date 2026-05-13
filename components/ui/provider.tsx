"use client"

import { ChakraProvider, defaultSystem } from "@chakra-ui/react"
import {
  ColorModeProvider,
  type ColorModeProviderProps,
} from "./color-mode"
import { CacheProvider } from "@chakra-ui/next-js";

export function Provider(props: ColorModeProviderProps) {
  return (
    <CacheProvider>
      <ChakraProvider value={defaultSystem}>
        <ColorModeProvider {...props} />
      </ChakraProvider>
    </CacheProvider>
  )
}
