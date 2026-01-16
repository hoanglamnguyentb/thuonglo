import Flex from '@/components/shared-components/Flex';
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Input, Row, Select } from 'antd';
import classes from './page.module.css';
import { IUpsertOperationRequest } from '@/services/operation/operation.service';

interface SearchProps {
  onFinish: ((values: IUpsertOperationRequest) => void) | undefined;
}
const Search: React.FC<SearchProps> = ({ onFinish }) => {
  return (
    <>
      <Card className={`${classes.customCardShadow} ${classes.mgButton10}`}>
        <Form
          layout="vertical"
          name="basic"
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 24 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          autoComplete="off"
        >
          <Row gutter={24} justify={'center'}>
            <Col span={8}>
              <Form.Item<IUpsertOperationRequest> label="Mã thao tác" name="code">
                <Input placeholder="Mã thao tác" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item<IUpsertOperationRequest> label="Tên thao tác" name="name">
                <Input placeholder="Tên thao tác" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item<IUpsertOperationRequest> label="Trạng thái" name="isShow">
                <Select defaultValue={null}>
                  <Select.Option value={null}>-- Chọn trạng thái --</Select.Option>
                  <Select.Option value={true}>Hiển thị</Select.Option>
                  <Select.Option value={false}>Không hiển thị</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Flex alignItems="center" justifyContent="center">
            <Button
              type="primary"
              htmlType="submit"
              icon={<SearchOutlined />}
              className={classes.mgright5}
              size="small"
            >
              Tìm kiếm
            </Button>
          </Flex>
        </Form>
      </Card>
    </>
  );
};

export default Search;
