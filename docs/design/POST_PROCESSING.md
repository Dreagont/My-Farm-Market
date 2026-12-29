# Post Processing V3

## Ranh giới hình ảnh

Post effects chỉ áp world; HUD, panel, số tiền, focus ring và thông báo HTML đứng ngoài. Base sprites giữ nearest sampling và silhouette pixel. Không áp fullscreen blur hoặc bloom toàn cảnh. Bloom mịn chỉ nằm trên emissive mask riêng, không thay chi tiết sprite bằng vùng sáng.

| Effect | Inputs / asset | Implementation / ordering | Tần suất và cost | Preset / desktop fallback | Acceptance |
|---|---|---|---|---|---|
| Controlled color grading | `uWorldTint`, exposure, saturation clamp | Một color transform không sampling lân cận sau lighting; LUT đơn giản tùy profile | Uniform khi thời tiết đổi, tối đa một world pass | Low palette tint, Medium+ shader nếu cần | Cỏ emerald, đất nâu, hàng đỏ/vàng vẫn tách; UI không đổi màu |
| Selective bloom | Emissive mask của đèn, mutation hiếm, sign | Downsample mask → horizontal/vertical bounded blur → additive composite | Mask 1/4 resolution Medium/High, 1/2 Ultra; chỉ vùng có emitter | Low authored glow sprite; Medium ít emitter | Không bloom grass/ivory text; sprite gốc vẫn sắc |
| Highlight management | Emission intensity, scene brightness estimate | Clamp emitter contribution; giới hạn highlight vùng tương tác | Khi state/light thay, không đọc pixels CPU mỗi frame | Mọi preset | Không cháy trắng icon sản phẩm hoặc che ready state |
| Vignette | Authored border mask, strength 0..0.06 | Overlay world, trước world labels | Static, không cần full filter | Mặc định off mọi preset, setting tự chọn | Không làm cạnh farm/đường đến cửa khó thấy |
| Reduced motion | User/OS preference | Tắt shake, pulse nhanh, zoom tự động; giữ thẻ tĩnh | Event-driven | Mọi preset | Thông tin thưởng/hiếm/migration vẫn đầy đủ |

## Bloom contract

Emission chỉ do manifest khai báo: lantern, store sign, machine status light, rare overlay. Không trích “mọi pixel sáng” từ toàn scene. Radius Medium 2, High 4, Ultra 6 world px; intensity mặc định 0.12, giới hạn 0.22. Nếu giữ mask quarter-resolution, chuyển radius theo kích thước target để bán kính trên world nhất quán. Padding target bao phủ bán kính thật; filter area không phình thành full-map texture. Glow tắt khi không có emitter visible.

Trong P16 cần một emitter thật, mask debug và so bật/tắt để chứng minh selective bloom. P19 mở rộng đầy đủ lighting/event masks; P14 so alpha edges và GPU allocation. Không gọi một ảnh PNG glow là shader bloom đã triển khai ở High/Ultra.

## Color và accessibility

Exposure thay chậm, không auto-exposure làm camera nhìn sông rồi tối cả ruộng. Night và rain do Lighting cung cấp; grading chỉ điều chỉnh hoàn thiện, không áp hai lớp night tint. Không nháy toàn màn khi mutation, research hoặc upgrade; người tắt flashes vẫn thấy border, icon và text. World label có nền/outline riêng; HTML contrast đo theo [UI tokens](UI_DESIGN_SYSTEM.md), không suy từ palette đẹp.

## Verification

Chụp base/lighting/emission/final cùng camera ở ngày, đêm, mưa, Rush và rare mutation. Tắt effect lần lượt: chỉ lớp dự kiến đổi, không thay state/clock/RNG. Kiểm emitter bị cull không để ghost; map unload giải phóng target; context restore tái tạo mask. Đo số pass, target dimensions và memory; nếu vượt budget thì tối ưu ROI/pooling hoặc đề xuất preset khác rõ ràng, không xóa feature khỏi acceptance.
