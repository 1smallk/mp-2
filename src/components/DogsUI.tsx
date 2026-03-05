import styled from "styled-components";
import type { DogInfo } from "../interfaces/DogInfo.ts";

const AllDogsWrapper = styled.div`
  display: flex;
  flex-flow: row wrap;
  justify-content: space-evenly;
  background-color: lightpink;
`;

const SingleDogWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 25%;
  padding: 5%;
  margin: 1%;
  border: 3px darkpink solid;
  font: italic small-caps bold calc(2px + 1vw) bold sans-serif, serif;
  text-align: center;
`;

export default function DogsUI(props: { data: DogInfo[] }) {
  return (
    <AllDogsWrapper>
      {props.data.map((dog: DogInfo) => (
        <SingleDogWrapper key={dog.id}>
          <h1>{dog.attributes.name}</h1>

          <p>
            Life Span: {dog.attributes.life.min} - {dog.attributes.life.max} years
          </p>

          <p>
            Male Weight: {dog.attributes.male_weight.min} - {dog.attributes.male_weight.max} lbs
          </p>

          <p>
            Female Weight: {dog.attributes.female_weight.min} - {dog.attributes.female_weight.max} lbs
          </p>
        </SingleDogWrapper>
      ))}
    </AllDogsWrapper>
  );
}

