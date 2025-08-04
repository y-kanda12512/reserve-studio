/* eslint-disable jsx-a11y/alt-text */
import { Document, Page, Text, View, StyleSheet, Font, Image } from "@react-pdf/renderer";
import dayjs from "dayjs";
import { UserReservationDetail } from "@/features/entries/reservation/types";
import { ProfileData } from "../profile/types/profileData";

Font.register({
    family: "NotoSansJP",
    src: "/fonts/NotoSansJP-Regular.ttf",
    fontWeight: 400,
});
Font.register({
    family: "NotoSansJP",
    src: "/fonts/NotoSansJP-Bold.ttf",
    fontWeight: 700,
});

const styles = StyleSheet.create({
    page: {
        padding: 40,
        fontSize: 12,
        fontFamily: "NotoSansJP",
    },
    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 24,
    },
    title: {
        fontSize: 20,
        fontWeight: 700,
    },
    number: { fontSize: 12 },
    nameTitle: { fontSize: 20, fontWeight: 700 },
    nameRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: "#000",
        paddingBottom: 4,
        marginBottom: 16,
    },
    taxItem: { marginLeft: 20 },
    note: { marginBottom: 8 },
    stampRow: { flexDirection: "row", marginTop: 32 },
    stampBox: {
        width: 100,
        height: 100,
        borderWidth: 1,
        borderColor: "#000",
        alignItems: "center",
        justifyContent: "center",
        padding: 4,
    },
    companyInfo: { marginLeft: 16, fontSize: 12 },
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: "#000",
        marginBottom: 20,
        paddingBottom: 4,
        fontSize: 16,
        fontWeight: 700,
    },
    reservationDateRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: "#000",
        marginBottom: 20,
        paddingBottom: 4,
        fontSize: 16,
    },
    reservationDateLabel: { fontSize: 14 },
    reservationDateValue: { fontSize: 16 },
    taxContainer: {
        flexDirection: "column",
        rowGap: 4,
        marginBottom: 20,
    },
    taxRow: {
        flexDirection: "row",
    },
    taxLabel: {
        width: "70%",
        textAlign: "right",
        paddingRight: 8,
    },
    taxValue: {
        width: "30%",
        textAlign: "right",
    },
    image: { width: 105, height: 32, marginTop: 8 },
});

type Props = {
    profileData: ProfileData;
    reservation: UserReservationDetail;
};

export const ReceiptPDF = ({ profileData, reservation }: Props) => {
    const fullName = `${profileData.lastName}　${profileData.firstName}`;
    const issuedDate = dayjs().format("YYYY/MM/DD");
    const usageDate = dayjs(reservation.startTime).format("YYYY/MM/DD");
    const usageTime = `${dayjs(reservation.startTime).format("HH:mm")}〜${dayjs(reservation.endTime).format("HH:mm")}`;

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {/* タイトル */}
                <View style={styles.titleRow}>
                    <Text style={styles.title}>領収書</Text>
                    <Text style={styles.number}>No. {reservation.reservationNumber}</Text>
                </View>
                {/* 宛名 */}
                <View style={styles.nameRow}>
                    <Text style={styles}>{fullName}</Text>
                    <Text>様</Text>
                </View>
                {/* ─── 合計（税込） ─── */}
                <View style={styles.totalRow}>
                    <Text>金額</Text>
                    <Text>¥{reservation.totalAmount.toLocaleString()}-</Text>
                </View>

                {/* ─── 税内訳 ─── */}
                <View style={styles.taxContainer}>
                    <View style={styles.taxRow}>
                        <Text style={styles.taxLabel}>10%対象</Text>
                        <Text style={styles.taxValue}>¥{reservation.subtotalAmount.toLocaleString()}円</Text>
                    </View>
                    <View style={styles.taxRow}>
                        <Text style={styles.taxLabel}>消費税</Text>
                        <Text style={[styles.taxValue]}>¥{reservation.taxAmount.toLocaleString()}円</Text>
                    </View>
                </View>

                {/* ─── 利用日時 ─── */}
                <View style={styles.reservationDateRow}>
                    <Text style={styles.reservationDateLabel}>利用日時</Text>
                    <Text style={styles.reservationDateValue}>
                        {usageDate}-{usageTime}
                    </Text>
                </View>

                {/* 但し書き */}
                <Text style={styles.note}>但 利用料として</Text>
                <Text style={styles.note}>{issuedDate} 上記正に領収いたしました。</Text>

                {/* 収入印紙 + 店舗名 */}
                <View style={styles.stampRow}>
                    <View style={styles.stampBox}>
                        <Text>収　入</Text>
                        <Text>印　紙</Text>
                    </View>
                    <View style={styles.companyInfo}>
                        <Text>{reservation.storeName}</Text>
                        <Text>{reservation.storePostalCode}</Text>
                        <Text>{reservation.storeAddress}</Text>
                        <Text>登録番号 T{reservation.companyInvoiceRegistrationNumber}</Text>
                        <Image src="/common/BlastOut-black-logo.png" style={styles.image} />
                    </View>
                </View>
            </Page>
        </Document>
    );
};
