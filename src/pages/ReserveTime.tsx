import type { ReactElement } from "react";
import SectionHeading from "../components/SectionHeading";
import SectionName from "../components/SectionName";
import "../assets/scss/reserve-time.scss";
import BodyText from "../components/BodyText";
import ButtonLink from "../components/ButtonLink";
import type { Language } from "../App";

interface Props {
  activeLanguage: Language;
}

const ReserveTime = ({ activeLanguage }: Props): ReactElement => {
  return (
    <div id="varaa-aika" className="reserve-time">
      <SectionName
        bgVariant="dark"
        text={activeLanguage === "Suomi" ? "Varaa aika" : "Book an appointment"}
      />
      <SectionHeading
        bgVariant="dark"
        nonItalics={
          activeLanguage === "Suomi" ? "Kiinnostuitko" : "Interested in"
        }
        italics={
          activeLanguage === "Suomi"
            ? "osteopaattisesta hoidosta?"
            : "osteopathic care?"
        }
      />
      {activeLanguage === "Suomi" && (
        <>
          <BodyText bgVariant="dark">
            Vastaanottoni on auki tiistaisin ja torstaisin Albertinkatu 17:ssa.
          </BodyText>
        </>
      )}
      {activeLanguage === "English" && (
        <>
          <BodyText bgVariant="dark">
            My practice is open on Tuesdays and Thursdays at Albertinkatu 17.
          </BodyText>
        </>
      )}
      <BodyText bgVariant="dark">
        {activeLanguage === "Suomi"
          ? "Hinta 80€ / käynti"
          : "Price 80€ / appointment"}
      </BodyText>
      {activeLanguage === "Suomi" && (
        <>
          <BodyText bgVariant="dark">Opiskelijoille -15% alennus.</BodyText>
        </>
      )}
      {activeLanguage === "English" && (
        <>
          <BodyText bgVariant="dark">Student discount 15%.</BodyText>
        </>
      )}
      <div className="button-container">
        <ButtonLink
          variant="medium"
          href={
            activeLanguage === "Suomi"
              ? "https://nettivaraus6.ajas.fi/fi/df02223c9d93"
              : "https://nettivaraus6.ajas.fi/en/df02223c9d93"
          }
          target="_blank"
          rel="noopener noreferrer"
        >
          {activeLanguage === "Suomi" ? "Varaa aika" : "Book an appointment"}
        </ButtonLink>
      </div>
    </div>
  );
};

export default ReserveTime;
