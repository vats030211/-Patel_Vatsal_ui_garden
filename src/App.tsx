import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Button,
  Label,
  Text,
  Table,
  TableHeader,
  TableRow,
  TableCell,
  TableFooter,
  Dropdown,
  RadioButton,
  Img,
  HeroImage,
  Card,
} from './components';

const Page = styled.div`
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  max-width: 960px;
  margin: 0 auto;
  padding: 24px;
`;

const Section = styled.section`
  margin: 40px 0;
`;

const SectionTitle = styled.h2`
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 8px;
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
`;

function App() {
  const [dropdownValue, setDropdownValue] = useState('1');
  const [radioValue, setRadioValue] = useState('a');

  return (
    <Page>
      <HeroImage
        src="https://placehold.co/1200x500"
        alt="UI Garden hero banner"
        title="UI Garden Component Library"
        subtitle="Built with React, TypeScript, styled-components, and Storybook"
      />

      <Section>
        <SectionTitle>Buttons</SectionTitle>
        <Row>
          <Button label="Primary" backgroundColor="#3b82f6" />
          <Button label="Disabled" backgroundColor="#3b82f6" disabled />
        </Row>
      </Section>

      <Section>
        <SectionTitle>Label &amp; Text</SectionTitle>
        <Row>
          <Label text="Username" backgroundColor="#f3f4f6" />
          <Label text="Disabled label" backgroundColor="#f3f4f6" disabled />
        </Row>
        <Text content="This is a sample paragraph rendered with the Text component." />
      </Section>

      <Section>
        <SectionTitle>Dropdown &amp; Radio Buttons</SectionTitle>
        <Row>
          <Dropdown
            options={[
              { label: 'Option 1', value: '1' },
              { label: 'Option 2', value: '2' },
              { label: 'Option 3', value: '3' },
            ]}
            value={dropdownValue}
            onChange={setDropdownValue}
          />
          <RadioButton
            label="Option A"
            name="demo-group"
            checked={radioValue === 'a'}
            onChange={() => setRadioValue('a')}
          />
          <RadioButton
            label="Option B"
            name="demo-group"
            checked={radioValue === 'b'}
            onChange={() => setRadioValue('b')}
          />
          <RadioButton label="Disabled" name="demo-group-disabled" disabled />
        </Row>
      </Section>

      <Section>
        <SectionTitle>Image &amp; Card</SectionTitle>
        <Row>
          <Img src="https://placehold.co/200x150" alt="Sample placeholder" />
          <Card
            title="Component Library"
            content="A reusable set of UI building blocks for fast product development."
            imageSrc="https://placehold.co/320x160"
          />
        </Row>
      </Section>

      <Section>
        <SectionTitle>Table</SectionTitle>
        <Table>
          <TableHeader columns={['Name', 'Role', 'Status']} />
          <tbody>
            <TableRow>
              <TableCell content="Jane Doe" />
              <TableCell content="Developer" />
              <TableCell content="Active" />
            </TableRow>
            <TableRow>
              <TableCell content="John Smith" />
              <TableCell content="Designer" />
              <TableCell content="Active" />
            </TableRow>
          </tbody>
          <TableFooter content="2 rows" />
        </Table>
      </Section>
    </Page>
  );
}

export default App;
