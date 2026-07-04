import { Product } from './types';
import imgRau from './assets/images/soil_rau_1783162389978.jpg';
import imgLan from './assets/images/soil_lan_1783162404585.jpg';
import imgSanVuon from './assets/images/soil_san_vuon_1783162420160.jpg';
import imgTrunQue from './assets/images/phan_trun_que_1783162437017.jpg';
import imgHoaHong from './assets/images/soil_hoa_hong_1783162450989.jpg';
import imgPhanGa from './assets/images/phan_ga_1783162465165.jpg';

const baseDescription = `Đất trồng cây cần được trải qua quá trình xử lý mầm bệnh, giàu dinh dưỡng, tạo độ tơi xốp, ít hao hụt…nhằm tạo môi trường phát triển tốt nhất cho cây. Vậy, cách nhận biết giá thể trồng cây cảnh chất lượng là:

- Khả năng giữ nước: Đất cần đảm bảo được độ ẩm và có khả năng giữ nước đủ.
- Khả năng thoát nước: Đất cần thoát nước tốt ngay sau khi tưới, tránh giúp cây bị ngập úng và chết.
- Thành phần đất: Đất có sự cân bằng hài hòa giữa các thành phần như mùn hữu cơ, phân bón hữu cơ, chất vô cơ và các chất khoáng cần thiết khác.
- Độ pH: Tốt nhất là từ 5.5 – 7.0
- Nguồn gốc: Nếu mua đất, cần lựa chọn nhà sản xuất, nhà phân phối đáng tin cậy.`;

export const products: Product[] = [
  {
    id: '1',
    name: 'Đất Sạch Trồng Rau Namix',
    supplier: 'Namix Việt Nam',
    category: 'Đất trồng rau',
    price: 35000,
    weight: 20,
    image: imgRau,
    organic_certified: true,
    sold: 1250,
    description: `${baseDescription}\n\nƯu điểm: Đã được bổ sung sẵn phân hữu cơ, nguồn gốc rõ ràng, không chứa mầm bệnh gây hại cho rau sạch.\nCách sử dụng đất trồng: Đổ trực tiếp vào khay/chậu, gieo hạt hoặc trồng cây con, tưới ẩm nhẹ là có thể dùng ngay mà không cần phối trộn thêm.`
  },
  {
    id: '2',
    name: 'Giá Thể Trồng Lan SFarm',
    supplier: 'SFarm Hữu Cơ',
    category: 'Giá thể lan',
    price: 45000,
    weight: 10,
    image: imgLan,
    organic_certified: true,
    sold: 840,
    description: `${baseDescription}\n\nƯu điểm: Giữ ẩm vừa phải, cực kỳ thoáng khí, vỏ thông đã qua xử lý nấm bệnh, độ bền cao ít bị mục.\nCách sử dụng đất trồng: Lót mút xốp dưới đáy chậu, cho giá thể vào và đặt gốc lan sao cho hở phần cổ rễ để tránh thối rễ.`
  },
  {
    id: '3',
    name: 'Đất Phối Trộn Sân Vườn',
    supplier: 'EcoGarden',
    category: 'Sân vườn',
    price: 55000,
    weight: 50,
    image: imgSanVuon,
    organic_certified: false,
    sold: 320,
    description: `${baseDescription}\n\nƯu điểm: Khối lượng lớn, giá thành hợp lý, phù hợp cho việc san lấp và trồng cây công trình, thảm cỏ, cây bóng mát.\nCách sử dụng đất trồng: Xới xáo lớp đất cũ, đổ trực tiếp đất mới lên và san phẳng, có thể rải thêm phân lót trước khi trồng.`
  },
  {
    id: '4',
    name: 'Phân Trùn Quế Cao Cấp',
    supplier: 'SFarm Hữu Cơ',
    category: 'Phân bón',
    price: 25000,
    weight: 5,
    image: imgTrunQue,
    organic_certified: true,
    sold: 2100,
    description: `${baseDescription}\n\nƯu điểm: Phân hữu cơ tự nhiên 100%, an toàn, lành tính, không gây nóng chết cây, giúp cải tạo đất bạc màu.\nCách sử dụng đất trồng: Rải đều quanh gốc cây với lượng 100-200g tùy kích thước cây, hoặc trộn cùng đất mới với tỷ lệ 1:4.`
  },
  {
    id: '5',
    name: 'Đất Trồng Hoa Hồng',
    supplier: 'EcoGarden',
    category: 'Hoa/Cây cảnh',
    price: 40000,
    weight: 20,
    image: imgHoaHong,
    organic_certified: true,
    sold: 530,
    description: `${baseDescription}\n\nƯu điểm: Độ tơi xốp cực cao nhờ đá perlite, giàu kali và vi lượng giúp hoa hồng bật mầm mạnh, form hoa to đẹp.\nCách sử dụng đất trồng: Lót đáy chậu bằng xỉ than/sỏi, cho đất vào và trồng gốc hồng ngập đến phần mắt ghép, tưới đẫm.`
  },
  {
    id: '6',
    name: 'Phân Gà Hữu Cơ Nhật Bản',
    supplier: 'Namix Việt Nam',
    category: 'Phân bón',
    price: 15000,
    weight: 2,
    image: imgPhanGa,
    organic_certified: true,
    sold: 4050,
    description: `${baseDescription}\n\nƯu điểm: Đã qua xử lý lên men kỹ, không mùi hôi, dạng viên nén dễ tan, cung cấp dinh dưỡng NPK dồi dào.\nCách sử dụng đất trồng: Bón lót hoặc bón thúc. Đào rãnh nông quanh gốc cách 10cm, rải phân và lấp đất lại, sau đó tưới nước.`
  }
];
