import { Pagination as AntPagination, ConfigProvider } from "antd"

const Pagination = () => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Pagination: {
            itemActiveBg: "#1890FF",
            itemActiveColor: "#ffffff",
            colorPrimary: "#1890FF",
          },
        },
      }}
    >
      <AntPagination defaultCurrent={1} total={50} />
    </ConfigProvider>
  )
}
export default Pagination
