import { Grid } from "@chakra-ui/react";
import type { ReactNode } from "react";

export function GraphLayout({ children }: { children: ReactNode }) {
  return (
    <Grid
      templateColumns="auto auto auto auto"
      columnGap={20}
      padding={10}
      alignItems="center"   // <-- THIS MATTERS
    >
      {children}
    </Grid>
  );
}
