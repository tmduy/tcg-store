import type { Metadata } from "next";
import { Header, Footer } from "@/components/store";
import { getLocale } from "@/lib/locale";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "vi"
    ? { title: "Chính sách riêng tư | TCG Store", description: "Chính sách riêng tư tạm thời của TCG Store." }
    : { title: "Privacy Policy | TCG Store", description: "Temporary privacy policy for TCG Store." };
}

export default async function Privacy() {
  const locale = await getLocale();
  const vi = locale === "vi";
  return <>
    <Header locale={locale}/>
    <main className="policy-page">
      <div className="policy-shell">
        <div className="policy-status">{vi ? "Đang hoàn thiện chính sách" : "Policy in progress"}</div>
        <h1>{vi ? "Chính sách riêng tư" : "Privacy Policy"}</h1>
        <p className="policy-lead">{vi ? "Chính sách tạm thời này mô tả cách TCG Store hiện xử lý thông tin khách hàng. Nội dung chính thức sẽ được cập nhật khi quy trình vận hành hoàn thiện." : "This temporary policy describes how TCG Store currently handles customer information. The official policy will be updated when operations are finalized."}</p>
        <section><h2>{vi ? "1. Thông tin thu thập" : "1. Information we collect"}</h2><p>{vi ? "TCG Store có thể thu thập tên, số điện thoại, địa chỉ giao hàng, thông tin đơn hàng và nội dung khách hàng gửi qua Zalo/Facebook khi khách hàng liên hệ hoặc đặt hàng." : "TCG Store may collect name, phone number, delivery address, order details, and messages sent through Zalo/Facebook when customers contact us or place orders."}</p></section>
        <section><h2>{vi ? "2. Mục đích sử dụng" : "2. How we use information"}</h2><p>{vi ? "Thông tin được dùng để xác nhận đơn hàng, liên hệ giao hàng, hỗ trợ đổi trả, xử lý thanh toán và cải thiện trải nghiệm khách hàng." : "Information is used to confirm orders, arrange delivery, support returns, process payments, and improve customer experience."}</p></section>
        <section><h2>{vi ? "3. Chia sẻ thông tin" : "3. Sharing information"}</h2><p>{vi ? "TCG Store chỉ chia sẻ thông tin cần thiết với đơn vị vận chuyển hoặc đối tác thanh toán khi cần hoàn tất đơn hàng. Chúng tôi không bán dữ liệu khách hàng." : "TCG Store shares only necessary information with carriers or payment partners when required to complete an order. We do not sell customer data."}</p></section>
        <section><h2>{vi ? "4. Bảo vệ dữ liệu" : "4. Data protection"}</h2><p>{vi ? "TCG Store áp dụng các biện pháp hợp lý để giới hạn truy cập và bảo vệ dữ liệu. Tuy nhiên, không có hệ thống trực tuyến nào đảm bảo an toàn tuyệt đối." : "TCG Store applies reasonable measures to limit access and protect data. No online system can guarantee absolute security."}</p></section>
        <section><h2>{vi ? "5. Quyền của khách hàng" : "5. Customer rights"}</h2><p>{vi ? "Khách hàng có thể yêu cầu xem, sửa hoặc xóa thông tin cá nhân khi phù hợp và khi không ảnh hưởng nghĩa vụ lưu trữ theo pháp luật hoặc quy trình vận hành." : "Customers may request access, correction, or deletion of personal information where applicable and where it does not affect legal retention or operational requirements."}</p></section>
        <section><h2>{vi ? "6. Liên hệ" : "6. Contact"}</h2><p>{vi ? "Để hỏi về dữ liệu cá nhân, vui lòng liên hệ TCG Store qua Zalo/Facebook hoặc số điện thoại trong phần Tìm chúng tôi." : "For privacy questions, contact TCG Store through Zalo/Facebook or the phone number in Find Us."}</p></section>
      </div>
    </main>
    <Footer locale={locale}/>
  </>;
}
