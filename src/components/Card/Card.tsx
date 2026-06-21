import React from 'react';
import styled from 'styled-components';
import { CardProps } from './Card.types';

const StyledCard = styled.div<{ backgroundColor?: string; disabled?: boolean }>`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 320px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
  background-color: ${({ backgroundColor, disabled }) =>
    disabled ? '#cccccc' : backgroundColor || '#ffffff'};
  color: ${({ disabled }) => (disabled ? '#777777' : '#111111')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'default')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);

  @media (max-width: 480px) {
    max-width: 100%;
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover;
`;

const CardBody = styled.div`
  padding: 16px;
`;

const CardTitle = styled.h3`
  margin: 0 0 8px 0;
  font-size: 1.1rem;
`;

const CardText = styled.p`
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.4;
`;

const Card: React.FC<CardProps> = ({
  title,
  content,
  imageSrc,
  disabled = false,
  backgroundColor,
}) => {
  return (
    <StyledCard
      backgroundColor={backgroundColor}
      disabled={disabled}
      data-testid="card"
      aria-disabled={disabled}
    >
      {imageSrc && <CardImage src={imageSrc} alt={title} />}
      <CardBody>
        <CardTitle>{title}</CardTitle>
        <CardText>{content}</CardText>
      </CardBody>
    </StyledCard>
  );
};

export default Card;
