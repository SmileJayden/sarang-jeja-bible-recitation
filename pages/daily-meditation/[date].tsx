import { GetStaticPaths, GetStaticProps } from "next";
import NextLink from "next/link";
import { Button, Card, Divider, Page, Spacer, Text } from "@geist-ui/react";
import MEDITATIONS from "../../constants/meditations.json";
import { LinkPath } from "../../constants/links";
import { IMeditation } from "../../types";

type Props = {
  meditation: IMeditation;
  prevDate: string;
  nextDate: string;
};

const ALL = MEDITATIONS as IMeditation[];

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: ALL.map(({ md }) => ({ params: { date: md } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const index = ALL.findIndex(({ md }) => md === params?.date);
  const meditation = ALL[index];
  if (!meditation) return { notFound: true };
  const prev = ALL[(index - 1 + ALL.length) % ALL.length];
  const next = ALL[(index + 1) % ALL.length];
  return {
    props: {
      meditation,
      prevDate: prev?.md ?? meditation.md,
      nextDate: next?.md ?? meditation.md,
    },
  };
};

const toLabel = (md: string) => {
  const [m, d] = md.split("-").map(Number);
  return `${m}월 ${d}일`;
};

function Section({ title, children }: { title: string; children: string }) {
  return (
    <>
      <Text h4 style={{ marginBottom: "0.5rem", color: "#0070f3" }}>
        {title}
      </Text>
      {children.split("\n\n").map((paragraph, i) => (
        <Text p key={i} style={{ marginTop: 0, lineHeight: 1.8 }}>
          {paragraph}
        </Text>
      ))}
      <Spacer y={1} />
    </>
  );
}

export default function DailyMeditation({
  meditation,
  prevDate,
  nextDate,
}: Props) {
  const { md, ko, en, ref, verses, core, life, questions, prayer } = meditation;

  return (
    <Page.Content className={"contents-main"}>
      <Text p type="secondary" style={{ textAlign: "center", margin: 0 }}>
        {toLabel(md)}
      </Text>
      <Text h3 style={{ textAlign: "center", marginBottom: 0 }}>
        {ko}
      </Text>
      <Text
        small
        i
        type="secondary"
        style={{ display: "block", textAlign: "center" }}
      >
        {en}
      </Text>
      <Spacer y={1.5} />

      <Card shadow style={{ borderColor: "#79a8f7", borderWidth: "2.5px" }}>
        <Card.Content>
          <Text b h4>
            {ref}
          </Text>
        </Card.Content>
        <Divider y={0} style={{ backgroundColor: "#9cc0ff" }} />
        <Card.Content>
          <Text blockquote style={{ whiteSpace: "pre-wrap" }}>
            {verses.map(([n, t]) => `${n} ${t}`).join("\n")}
          </Text>
        </Card.Content>
      </Card>
      <Spacer y={1.5} />

      <Section title="최고봉 핵심">{core}</Section>
      <Text
        small
        type="secondary"
        style={{ display: "block", marginTop: "-1rem" }}
      >
        전문: 『주님은 나의 최고봉』(오스왈드 챔버스) {toLabel(md)}
      </Text>
      <Spacer y={1.5} />
      <Section title="삶에 비추어">{life}</Section>

      <Text h4 style={{ marginBottom: "0.5rem", color: "#0070f3" }}>
        묵상 질문
      </Text>
      <ol style={{ marginTop: 0 }}>
        {questions.map((q, i) => (
          <li key={i} style={{ lineHeight: 1.8 }}>
            {q}
          </li>
        ))}
      </ol>
      <Spacer y={1} />
      <Section title="오늘의 기도">{prayer}</Section>

      <Divider />
      <Spacer y={1} />
      <div
        style={{ display: "flex", gap: "8px", justifyContent: "space-between" }}
      >
        <NextLink href={`${LinkPath.DAILY_MEDITATION}/${prevDate}`} passHref>
          <Button auto size="small">
            ⬅️ {toLabel(prevDate)}
          </Button>
        </NextLink>
        <NextLink href={LinkPath.DAILY_MEDITATION} passHref>
          <Button auto size="small" type="secondary-light">
            오늘
          </Button>
        </NextLink>
        <NextLink href={`${LinkPath.DAILY_MEDITATION}/${nextDate}`} passHref>
          <Button auto size="small">
            {toLabel(nextDate)} ➡️
          </Button>
        </NextLink>
      </div>
      <Spacer y={2} />
    </Page.Content>
  );
}
