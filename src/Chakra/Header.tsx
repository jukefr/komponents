import React from 'react';
import {
  Flex,
  Link,
  Button,
  Heading,
  Text,
  Spacer,
  Box,
  Stack,
  useBreakpointValue,
} from '@chakra-ui/react';

const LinkComponent = ({
  href,
  text,
  target,
}: {
  href?: string;
  text?: string;
  target?: string;
}) => (
  <Button target={target} as="a" variant="ghost" href={href}>
    {' '}
    <Text>{text}</Text>
  </Button>
);

export const Header = ({
  icons,
  title,
  links,
}: {
  icons: any[];
  title: string;
  links: { href: string; text: string; target: string }[];
}) => (
  <Flex
    as="nav"
    mb={12}
    align="center"
    justify="space-between"
    justifyContent={['center', 'center', 'initial', 'initial']}
    wrap="wrap"
    w="100%"
  >
    <Stack
      spacing={2}
      align="center"
      justify={['center', 'space-between', 'initial', 'initial']}
      direction={['column', 'row', 'row', 'row']}
      pt={[3, 3, 0, 0]}
      w="100%"
      wrap="wrap"
    >
      <Button variant="ghost" mr={3} as="a" href="/">
        {' '}
        <Heading letterSpacing={'tighter'} size="md" as="h1">
          {title}
        </Heading>
      </Button>

      {links && links.map((link) => <LinkComponent {...link} />)}
      <Box
        style={{
          marginLeft: useBreakpointValue({ sm: 'auto' }),
        }}
      >
        {icons && icons.map((icon) => icon)}
      </Box>
    </Stack>
  </Flex>
);
