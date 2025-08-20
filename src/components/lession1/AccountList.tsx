import React from "react";

const Header: React.FC = () => {
    return (
        <header style={{ backgroundColor: "#f5f5f5", padding: "10px" }}>
            <h1>Danh sách tài khoản</h1>
        </header>
    );
};

interface AccountItemProps {
    hoTen: string;
    trangThai: string;
    gioiTinh: string;
    diaChi: string;
    ngaySinh: string;
    hanhDong: string;
}

const AccountItem: React.FC<AccountItemProps> = ({
    hoTen,
    trangThai,
    gioiTinh,
    diaChi,
    ngaySinh,
    hanhDong,
}) => {
    return (
        <tr>
            <td>{hoTen}</td>
            <td>{trangThai}</td>
            <td>{gioiTinh}</td>
            <td>{diaChi}</td>
            <td>{ngaySinh}</td>
            <td>{hanhDong}</td>
        </tr>
    );
};

const AccountTable: React.FC = () => {
    const accounts: AccountItemProps[] = [
        {
            hoTen: "Ngty sinh",
            trangThai: "Di de",
            gioiTinh: "Nam",
            diaChi: "New York",
            ngaySinh: "11/02/1993",
            hanhDong: "50al",
        },
        {
            hoTen: "Makcim Lock",
            trangThai: "NƠ",
            gioiTinh: "Nam",
            diaChi: "New York",
            ngaySinh: "01/01/1990",
            hanhDong: "Sửa",
        },
    ];

    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ backgroundColor: "#ddd" }}>
                <tr>
                    <th>Người sinh</th>
                    <th>Di de</th>
                    <th>Giới tính</th>
                    <th>Địa chỉ</th>
                    <th>Ngày sinh</th>
                    <th>Hành động</th>
                </tr>
            </thead>
            <tbody>
                {accounts.map((account, index) => (
                    <AccountItem key={index} {...account} />
                ))}
            </tbody>
        </table>
    );
};

const AccountList: React.FC = () => {
    return (
        <div style={{ padding: "20px" }}>
            <Header />
            <AccountTable />
        </div>
    );
};

export default AccountList;