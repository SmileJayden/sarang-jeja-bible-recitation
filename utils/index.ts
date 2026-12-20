const ALL_SPECIAL_CHAR_REGEX = /[^a-zA-Zㄱ-ㅎㅏ-ㅣ가-힣ㅣ,]/g;

export const parseAnswer = (answer: string): string =>
  answer.replace(ALL_SPECIAL_CHAR_REGEX, "");

export const checkIsAnswerCorrect = (
  submission: string,
  answer: string
): boolean => parseAnswer(submission) === parseAnswer(answer);

export const getAnswerDiff = (submission: string, answer: string): string => {
  const parsedSubmission = parseAnswer(submission);
  const splitAnswer = answer.split(ALL_SPECIAL_CHAR_REGEX);

  let diffIndex = -1;
  let submissionSubStr = parsedSubmission;
  splitAnswer.forEach((elem, i) => {
    if (diffIndex > -1) return;

    if (i === splitAnswer.length - 1) {
      if (submissionSubStr !== elem) {
        diffIndex = i;
        return;
      }
    }

    if (submissionSubStr.startsWith(elem)) {
      submissionSubStr = submissionSubStr.substr(elem.length);
      return;
    }

    diffIndex = i;
  });

  splitAnswer[
    diffIndex
  ] = `<span class="wrong-word">${splitAnswer[diffIndex]}</span>`;

  return splitAnswer.join(" ");
};

export const getShuffledArray = <T>(array: T[]): T[] => {
  const resArray = [...array];
  for (let i = 0; i < array.length; i++) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = resArray[i];
    const b = resArray[j];
    if (a != null && b != null) {
      resArray[i] = b;
      resArray[j] = a;
    }
  }
  return resArray;
};

export const formatUnixTimestampToString = (dateTime: number): string => {
  return (
    new Date(dateTime * 1000).toISOString().slice(0, 10) +
    " at " +
    new Date(dateTime * 1000).toLocaleTimeString()
  );
};

export const getChapterLabel = (book: string) =>
  book === "시편" ? "편" : "장";

/** 한국 시간(Asia/Seoul) 기준 오늘 날짜를 "MM-DD" 형식으로 돌려준다. */
export const getTodayMonthDay = (now: Date = new Date()): string => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value;
  return `${get("month")}-${get("day")}`;
};
