"use client";

import React, { Dispatch, memo, SetStateAction, useCallback, useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin, { DateClickArg } from "@fullcalendar/interaction";
import { useReservation } from "../../contexts/ReservationContext";

type calenderProps = {
    selectedDate: string;
    setSelectedDate: Dispatch<SetStateAction<string>>;
};

const CalendarComponent = ({ selectedDate, setSelectedDate }: calenderProps) => {
    const { setReservationData } = useReservation();
    const [selectedInfo, setSelectedInfo] = useState<DateClickArg>();
    const [currentMonth, setCurrentMonth] = useState<number | null>(null);

    const prevArea = document.querySelector(".fc-prev-area");
    const nextArea = document.querySelector(".fc-next-area");
    const prevButton = document.querySelector(".fc-prev-button");
    const nextButton = document.querySelector(".fc-next-button");

    // Prevボタンの存在確認 & イベント登録
    if (prevButton && prevArea) {
        prevButton.addEventListener("focus", () => {
            prevArea.classList.add("focus-outline");
        });

        prevButton.addEventListener("blur", () => {
            prevArea.classList.remove("focus-outline");
        });
    }

    // Nextボタンの存在確認 & イベント登録
    if (nextButton && nextArea) {
        nextButton.addEventListener("focus", () => {
            nextArea.classList.add("focus-outline");
        });

        nextButton.addEventListener("blur", () => {
            nextArea.classList.remove("focus-outline");
        });
    }

    // 今日より前の日付の色を変更する
    useEffect(() => {
        const today = new Date().toISOString().split("T")[0];

        // すべての data-date 要素を取得
        const allDateElements = document.querySelectorAll("[data-date]");

        // 今日より前の日付の要素をフィルタリング
        const pastDateElements = Array.from(allDateElements).filter((el) => {
            const dateStr = el.getAttribute("data-date"); // data-date の値を取得
            return dateStr && dateStr < today; // 今日より前の日付のみ取得
        });

        // 過去の日付に対してスタイルを適用し、クリックできないようにする
        pastDateElements.forEach((el) => {
            el.classList.add("past-date");
        });
    }, [currentMonth]);

    // クリックされた日付が過去の日付かチェックする
    const clickDateCheckPastDate = (selectInfo: any): boolean => {
        const today = new Date().toISOString().split("T")[0];
        const clickedDate = new Date(selectInfo.date)
            .toLocaleDateString("ja-JP", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
            })
            .replace(/\//g, "-");

        if (clickedDate < today) {
            console.log("前日以降の日付は選択できません");
            return true;
        }

        return false;
    };

    // クリックされた日付が今月の日付かチェックする
    const clickDateCheckCurrentMonth = (selectInfo: any): boolean => {
        const clickedDate = selectInfo.date;
        const clickedMonth = clickedDate.getMonth();
        const currentMonth = new Date(selectInfo.view.currentStart).getMonth();

        if (clickedMonth !== currentMonth) {
            console.log("当月以外の日付は選択できません");
            return true;
        }

        return false;
    };

    // チェックした日付に色をつける
    const dateAddColor = (selectInfo: any) => {
        const clickedDate = selectInfo.dateStr;
        const clickedDateEl = document.querySelector(`[data-date="${clickedDate}"]`);

        if (clickedDateEl) {
            const dayTopEl = clickedDateEl.querySelector(".fc-daygrid-day-top");
            dayTopEl?.classList.add("highlighted-date");
        } else {
            console.log("該当の日付の要素が見つかりませんでした");
        }
    };

    // 現在の選択している日付かどうかをチェックする
    // 選択している日付であればそのまま処理を実行しない
    // それ以外の場合は現在ハイライトが当たっているセルの色を変更する
    const checkCurrentDate = (selectInfo: any): boolean => {
        if (selectedDate === selectInfo.dateStr) {
            console.log("現在選択されている日付はすでに選択されています");
            return true;
        }

        // 現在選択されている日付のhighlighted-dateを外す
        const highlightDate = document.querySelector(".highlighted-date");
        highlightDate?.classList.remove("highlighted-date");

        return false;
    };

    const handleViewDatesSet = useCallback(
        (info: any) => {
            const currentMonth = info.view.currentStart.getMonth() + 1;
            const currentYear = info.view.currentStart.getFullYear();
            // 今日の日付を取得
            // 今日の日付より前の日付はクラスを追加する

            console.log(`📌 現在の表示月: ${currentYear}年 ${currentMonth}月`);

            setCurrentMonth(currentMonth);

            if (selectedDate) {
                const clickedDateEl = document.querySelector(`[data-date="${selectedDate}"]`);
                if (clickedDateEl) {
                    const dayTopEl = clickedDateEl.querySelector(".fc-daygrid-day-top");
                    dayTopEl?.classList.add("highlighted-date");
                }
            }
        },
        [selectedDate]
    );

    const handleDateSelect = (selectInfo: DateClickArg) => {
        if (clickDateCheckCurrentMonth(selectInfo)) return;
        if (clickDateCheckPastDate(selectInfo)) return;
        if (checkCurrentDate(selectInfo)) return;

        setSelectedInfo(selectInfo);
        setSelectedDate(selectInfo.dateStr);
        setReservationData({ selectedDate: selectInfo.dateStr });
    };

    // より確実にセルの色更新を行うためuseEffectを使用する
    useEffect(() => {
        if (selectedInfo) {
            dateAddColor(selectedInfo);
        }
    }, [selectedInfo]);

    useEffect(() => {
        const toolbar = document.querySelector(".fc-toolbar");

        if (toolbar) {
            if (!document.querySelector(".fc-prev-area")) {
                const prevArea = document.createElement("div");
                const nextArea = document.createElement("div");

                prevArea.classList.add("fc-prev-area");
                nextArea.classList.add("fc-next-area");

                toolbar.appendChild(prevArea);
                toolbar.appendChild(nextArea);

                prevArea.addEventListener("click", () => {
                    const prevButton = document.querySelector(".fc-prev-button") as HTMLButtonElement | null;
                    if (prevButton) prevButton.click();
                });

                nextArea.addEventListener("click", () => {
                    const nextButton = document.querySelector(".fc-next-button") as HTMLButtonElement | null;
                    if (nextButton) nextButton.click();
                });
            }
        }

        return () => {
            document.querySelector(".fc-prev-area")?.remove();
            document.querySelector(".fc-next-area")?.remove();
        };
    }, []);

    useEffect(() => {
        const thisMonth = new Date().getMonth() + 1;
        const prevButton = document.querySelector(".fc-prev-button") as HTMLButtonElement | null;
        const prevArea = document.querySelector(".fc-prev-area") as HTMLElement | null;

        if (thisMonth === currentMonth) {
            // 今月に戻ったら Prev ボタンを無効化
            prevArea?.classList.add("no-click");
            prevArea?.setAttribute("tabindex", "-1");
            prevButton?.setAttribute("tabindex", "-1");

            // もしフォーカスされていたら解除する
            if (document.activeElement === prevButton && prevButton) {
                prevButton.blur();
            }
        } else {
            // 今月以外なら通常通り有効化
            prevArea?.classList.remove("no-click");
            prevArea?.removeAttribute("tabindex");
            prevButton?.removeAttribute("tabindex");
        }
    }, [currentMonth]);

    return (
        <div className="demo-app">
            <div className="demo-app-main">
                <p>選択された日付は{selectedDate ? selectedDate : "未選択"}</p>
                {/* events => 実際のAPIエンドポイントを記載する */}
                <FullCalendar
                    plugins={[dayGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    locale="ja"
                    titleFormat={{ year: "numeric", month: "long" }}
                    selectable={false}
                    dateClick={handleDateSelect}
                    dayCellContent={(arg: any) => {
                        return arg.date.getDate();
                    }}
                    datesSet={handleViewDatesSet}
                />
            </div>
        </div>
    );
};

export const ReservationCalendar = memo(CalendarComponent);
