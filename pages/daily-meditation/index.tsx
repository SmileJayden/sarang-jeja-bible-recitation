import { useEffect } from "react";
import { useRouter } from "next/router";
import { Loading, Page } from "@geist-ui/react";
import { LinkPath } from "../../constants/links";
import { getTodayMonthDay } from "../../utils";

// 오늘 날짜(한국 시간)의 묵상 페이지로 이동한다.
export default function DailyMeditationToday() {
  const router = useRouter();

  useEffect(() => {
    router.replace(`${LinkPath.DAILY_MEDITATION}/${getTodayMonthDay()}`);
  }, [router]);

  return (
    <Page.Content className={"contents-main"}>
      <Loading />
    </Page.Content>
  );
}
