import Flex from '@/components/shared-components/Flex';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import classes from './page.module.css';
import { IRoleSearchRequest } from '@/services/role/role.service';

interface SearchProps {
  onFinish: ((values: IRoleSearchRequest) => void) | undefined;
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
            <Col span={12}>
              <Form.Item<IRoleSearchRequest> label="Mã nhóm quyền" name="code">
                <Input placeholder="Mã nhóm quyền" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item<IRoleSearchRequest> label="Tên nhóm quyền" name="name">
                <Input placeholder="Tên nhóm quyền" />
              </Form.Item>
            </Col>
          </Row>

          <Flex alignItems="center" justifyContent="center">
            <Button
              type="primary"
              htmlType="submit"
              icon={<SearchOutlined />}
              className={classes.mgright5}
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
