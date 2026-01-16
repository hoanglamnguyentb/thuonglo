import { IAppUserDto } from '@/services/user/user.service';
import userRoleService, { IUpsertUserRoleRequest } from '@/services/userRole/userRole.service';
import { Form, FormProps, Input, Modal, Select, Typography } from 'antd';
import React, { useEffect } from 'react';
import { toast } from 'react-toastify';

const ROLE_OPTIONS = [
  { label: 'Admin', value: 'ADMIN' },
  { label: 'User', value: 'USER' },
];

interface Props {
  isOpen: boolean;
  user?: IAppUserDto | null;
  onClose: () => void;
  onSuccess: () => void;
}

const EditUserRoleModal: React.FC<Props> = (props) => {
  const [form] = Form.useForm<IUpsertUserRoleRequest>();

  const handleOnFinish: FormProps<IUpsertUserRoleRequest>['onFinish'] = async (formData) => {
    try {
      if (!props.user) return;

      const payload: IUpsertUserRoleRequest = {
        ...formData,
        userId: props.user.id!,
      };

      const response = await userRoleService.create(payload);

      if (response.status) {
        toast.success('Phân nhóm quyền thành công');
        form.resetFields();
        props.onSuccess();
        props.onClose();
      } else {
        toast.error(response.message);
      }
    } catch {
      toast.error('Có lỗi xảy ra');
    }
  };

  useEffect(() => {
    if (props.isOpen && props.user) {
      form.setFieldsValue({
        roleCode: props.user.vaiTro ?? [],
      });
    }
  }, [form, props.isOpen, props.user]);

  return (
    <Modal
      title="Phân nhóm quyền"
      open={props.isOpen}
      onOk={() => form.submit()}
      onCancel={props.onClose}
      okText="Xác nhận"
      cancelText="Đóng"
      destroyOnClose
    >
      <Form layout="vertical" form={form} onFinish={handleOnFinish} autoComplete="off">
        <Form.Item name="userId" hidden initialValue={props.user?.id}>
          <Input />
        </Form.Item>

        <Form.Item>
          <Typography>
            Người dùng: <strong>{props.user?.name}</strong>
          </Typography>
        </Form.Item>

        <Form.Item<IUpsertUserRoleRequest>
          label="Chọn nhóm quyền"
          name="roleCode"
          rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 nhóm quyền' }]}
        >
          <Select
            mode="multiple"
            placeholder="Chọn nhóm quyền người dùng"
            options={ROLE_OPTIONS}
            allowClear
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditUserRoleModal;
