// 富文本编辑器页面 - 展示 Quill 编辑器
import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import { Card, Button, Space, message } from 'antd';
import { SaveOutlined, ClearOutlined, EyeOutlined } from '@ant-design/icons';

// 导入 Quill 样式
import 'react-quill/dist/quill.snow.css';

const RichEditor: React.FC = () => {
  // 编辑器内容状态
  const [content, setContent] = useState<string>('');
  // 预览模式状态
  const [isPreview, setIsPreview] = useState<boolean>(false);

  // Quill 编辑器配置
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ font: [] }],
      [{ size: [] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }],
      ['link', 'image', 'video'],
      [{ color: [] }, { background: [] }],
      [{ align: [] }],
      ['clean']
    ],
    clipboard: {
      matchVisual: false
    }
  };

  const formats = [
    'header',
    'font',
    'size',
    'bold',
    'italic',
    'underline',
    'strike',
    'blockquote',
    'list',
    'bullet',
    'indent',
    'link',
    'image',
    'video',
    'color',
    'background',
    'align'
  ];

  // 保存内容
  const handleSave = () => {
    if (!content.trim()) {
      message.warning('内容不能为空！');
      return;
    }
    // 这里可以调用 API 保存内容
    // 开发环境可以打印查看
    if (process.env.NODE_ENV === 'development') {
      console.warn('保存的内容：', content);
    }
    message.success('内容保存成功！');
  };

  // 清空内容
  const handleClear = () => {
    setContent('');
    message.info('内容已清空');
  };

  // 切换预览模式
  const togglePreview = () => {
    setIsPreview(!isPreview);
  };

  return (
    <div className="rich-editor-page">
      {/* 页面标题 */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg p-8 mb-6 text-center">
        <h1 className="text-4xl font-bold mb-2">富文本编辑器</h1>
        <p className="text-lg">基于 Quill 的强大富文本编辑器</p>
      </div>

      {/* 编辑器卡片 */}
      <Card
        title={
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold">{isPreview ? '内容预览' : '编辑内容'}</span>
            <Space>
              <Button type="primary" icon={<EyeOutlined />} onClick={togglePreview}>
                {isPreview ? '编辑模式' : '预览模式'}
              </Button>
              <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
                保存
              </Button>
              <Button danger icon={<ClearOutlined />} onClick={handleClear}>
                清空
              </Button>
            </Space>
          </div>
        }
        className="shadow-lg"
      >
        {isPreview ? (
          // 预览模式
          <div
            className="ql-editor preview-content"
            dangerouslySetInnerHTML={{ __html: content || '<p>暂无内容</p>' }}
            style={{
              minHeight: '400px',
              border: '1px solid #d9d9d9',
              borderRadius: '8px',
              padding: '16px',
              backgroundColor: '#fafafa'
            }}
          />
        ) : null}
        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          modules={modules}
          formats={formats}
          placeholder="开始输入内容..."
          style={{ height: '400px', marginBottom: '50px', display: isPreview ? 'none' : 'block' }}
        />
      </Card>

      {/* 使用示例卡片 */}
      <Card
        title={<span className="text-xl font-bold">编辑器功能</span>}
        className="mt-6 shadow-md"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-bold text-blue-600 mb-2">富文本编辑</h3>
            <p className="text-gray-600">支持文字格式化、颜色、字体等</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h3 className="font-bold text-green-600 mb-2">多媒体支持</h3>
            <p className="text-gray-600">插入图片、视频、链接</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h3 className="font-bold text-purple-600 mb-2">列表和引用</h3>
            <p className="text-gray-600">有序列表、无序列表、引用块</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg">
            <h3 className="font-bold text-yellow-600 mb-2">代码块</h3>
            <p className="text-gray-600">支持代码格式化显示</p>
          </div>
          <div className="p-4 bg-pink-50 rounded-lg">
            <h3 className="font-bold text-pink-600 mb-2">对齐方式</h3>
            <p className="text-gray-600">左对齐、居中、右对齐</p>
          </div>
          <div className="p-4 bg-indigo-50 rounded-lg">
            <h3 className="font-bold text-indigo-600 mb-2">撤销重做</h3>
            <p className="text-gray-600">支持操作历史记录</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default RichEditor;
