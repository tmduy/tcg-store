import type { Metadata } from "next";
import { Header, Footer } from "@/components/store";
import { getLocale } from "@/lib/locale";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "vi"
    ? { title: "Giao hàng & đổi trả | TCG Store", description: "Chính sách giao hàng và đổi trả tạm thời của TCG Store." }
    : { title: "Shipping & Returns | TCG Store", description: "Temporary shipping and returns policy for TCG Store." };
}

export default async function ShippingReturns() {
  const locale = await getLocale();
  const vi = locale === "vi";
  return <>
    <Header locale={locale}/>
    <main className="policy-page">
      <div className="policy-shell">
        <div className="policy-status">{vi ? "Đang hoàn thiện chính sách" : "Policy in progress"}</div>
        <h1>{vi ? "Giao hàng & đổi trả" : "Shipping & Returns"}</h1>
        <p className="policy-lead">{vi ? "Chính sách tạm thời dưới đây giúp khách hàng hiểu quy trình hiện tại. TCG Store sẽ cập nhật nội dung chính thức khi chính sách vận hành hoàn thiện." : "This temporary policy explains our current process. TCG Store will update the official policy when operations are finalized."}</p>
        <section><h2>{vi ? "1. Giao hàng" : "1. Shipping"}</h2><p>{vi ? "TCG Store hiện giao hàng trong Việt Nam. Thời gian giao phụ thuộc địa chỉ nhận, đơn vị vận chuyển và tình trạng đơn hàng. Khách hàng sẽ được xác nhận phí và thời gian dự kiến trước khi thanh toán." : "TCG Store currently ships within Vietnam. Delivery time depends on destination, carrier, and order status. Shipping cost and estimated delivery time will be confirmed before payment."}</p><p>{vi ? "Đơn hàng chỉ được xử lý sau khi TCG Store xác nhận thanh toán hoặc phương thức thanh toán đã thống nhất." : "Orders are processed after payment confirmation or after the agreed payment method has been confirmed."}</p></section>
        <section><h2>{vi ? "2. Kiểm tra kiện hàng" : "2. Package inspection"}</h2><p>{vi ? "Khách hàng nên quay video khi mở kiện để hỗ trợ xác minh nếu sản phẩm bị lỗi, thiếu hoặc sai hàng. Hình ảnh/video cần được gửi trong thời gian hợp lý sau khi nhận hàng." : "Customers should record an unboxing video to help verify damaged, missing, or incorrect items. Evidence should be sent within a reasonable time after delivery."}</p></section>
        <section><h2>{vi ? "3. Đổi trả" : "3. Returns"}</h2><p>{vi ? "Sản phẩm bị lỗi do vận chuyển, sai sản phẩm hoặc thiếu hàng cần được báo ngay để TCG Store xác minh. Sản phẩm đã mở, đã bóc seal, bị thay đổi hoặc không còn nguyên trạng có thể không đủ điều kiện đổi trả." : "Shipping damage, incorrect items, or missing items should be reported promptly for verification. Opened, unsealed, altered, or non-original-condition items may not qualify for return."}</p><p>{vi ? "Thẻ Pokémon được bán theo tình trạng mô tả. Trừ trường hợp sai sản phẩm hoặc lỗi rõ ràng, thay đổi ý kiến sau khi mua không phải luôn được chấp nhận." : "Pokémon cards are sold according to the described condition. Except for incorrect or clearly defective items, change-of-mind returns may not be accepted."}</p></section>
        <section><h2>{vi ? "4. Hoàn tiền" : "4. Refunds"}</h2><p>{vi ? "Nếu đổi trả được chấp nhận, phương thức hoàn tiền và thời gian xử lý sẽ được xác nhận riêng theo từng trường hợp. Phí vận chuyển ban đầu có thể không được hoàn lại." : "When a return is approved, the refund method and processing time will be confirmed case by case. Original shipping charges may not be refundable."}</p></section>
        <section><h2>{vi ? "5. Liên hệ hỗ trợ" : "5. Support"}</h2><p>{vi ? "Vui lòng liên hệ TCG Store qua Zalo/Facebook hoặc số điện thoại trong phần Tìm chúng tôi để được hỗ trợ." : "Please contact TCG Store through Zalo/Facebook or the phone number in Find Us for support."}</p></section>
      </div>
    </main>
    <Footer locale={locale}/>
  </>;
}
