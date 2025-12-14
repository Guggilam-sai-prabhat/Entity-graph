import { Box, VStack, Text, Badge } from "@chakra-ui/react";
import { forwardRef } from "react";
import type { GraphEntity } from "../data/entities";

interface Props {
  entity: GraphEntity;
}

export const EntityCard = forwardRef<HTMLDivElement, Props>(
  ({ entity }, ref) => {
    return (
      <Box
        ref={ref}
        w="420px"
        minH="220px"
        borderWidth="2px"
        borderRadius="0px"
        bg={entity.isMine ? "blue.50" : "white"}
        borderColor={entity.isMine ? "blue.500" : "gray.300"}
        boxShadow={entity.isMine ? "lg" : "sm"}
      >
        <VStack
          height="100%"
          justify="center"
          align="center"
          gap={2}
          p={4}
        >
          <Text fontWeight="semibold">{entity.name}</Text>

          {entity.subtitle && (
            <Text fontSize="sm" color="gray.600" textAlign="center">
              {entity.subtitle}
            </Text>
          )}

          {entity.isMine && (
            <Badge colorScheme="blue">My Entity</Badge>
          )}
        </VStack>
      </Box>
    );
  }
);

EntityCard.displayName = "EntityCard";
