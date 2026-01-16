'use client';
import React from 'react';
import SlideWrapper from './slide/SlideWrapper';
import { Col, Flex, Row } from 'antd';
import DanhMucHeader from './DanhMucHeader';
import ContainerFluid from './container/ContainerFluid';
import CategorySectionHeader from './CategorySectionHeader';
import AccountCard from './cards/AccountCard';
import FAQCard from './cards/FAQCard';
import AppFooter from './AppFooter';
import ButtonChonDanhMuc from './buttons/ButtonChonDanhMuc';
import DefaultButton from './buttons/DefaultButton';
import TestButton from './buttons/PolygonButton';
import PolygonButton from './buttons/PolygonButton';
import PolygonDoubleButton from './buttons/PolygonDoubleButton';
const accounts = Array.from({ length: 8 }).map((_, i) => ({
  img: '/img/img-danhmuc.png',
  code: `22${i + 33}`,
  price: 54040000,
  salePrice: 54040000,
  oldPrice: 10000000,
}));

const faqs = Array.from({ length: 8 }).map((_, i) => ({
  img: '/img/img faq.png',
  title: 'HƯỚNG DẪN ĐĂNG KÝ VÀ ĐĂNG NHẬP TRÊN WEDSITE ACCVALORANT',
  date: '12/12/2020',
}));

const page = () => {
  return (
    <div className="bg-black h-screen">
      <ButtonChonDanhMuc text="Chọn mức giá"></ButtonChonDanhMuc>
      <DefaultButton>Default</DefaultButton>
      <PolygonButton>Đăng nhập</PolygonButton>
      <PolygonDoubleButton></PolygonDoubleButton>
    </div>
  );
};

export default page;
