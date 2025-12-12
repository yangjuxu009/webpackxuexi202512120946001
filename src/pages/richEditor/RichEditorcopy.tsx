import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import styles from './index.module.less';
import cls from 'classnames';

interface IReactQuillInputProps {
  [key: string]: any;
}
/** 富文本输入框 */
const ReactQuillInput = (props: IReactQuillInputProps) => {
  const {
    initValue = '',
    modules = {
      toolbar: [[{ color: [] }], ['bold', 'italic', 'underline'], ['link'], ['clean']]
    },
    formats = [
      'size',
      'header',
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
    ],
    onChange,
    onChangeSelection,
    ...restProps
  } = props || {};
  if (props?.disabled || props?.readOnly) {
    modules.toolbar = false;
  }
  const [lvalue, setLvalue] = useState(initValue);
  useEffect(() => {
    setLvalue(props?.value);
  }, [props?.value]);

  return (
    <ReactQuill
      {...restProps}
      theme="snow"
      value={lvalue}
      onChangeSelection={(s) => {
        if (onChangeSelection) {
          onChangeSelection(s);
        }
      }}
      onChange={(s) => {
        setLvalue(s);
        if (onChange) {
          onChange(s);
        }
      }}
      modules={modules}
      formats={formats}
    />
  );
};
/** 富文本输入框 */
export const ReactQuillInputColorWarper = (props: IReactQuillInputProps) => {
  const [localValue, setLocalValue] = useState('');
  useEffect(() => {
    setLocalValue(props.value);
  }, [props.value]);

  return (
    <div className={cls(styles.quillContainer, props?.className)}>
      <ReactQuillInput
        {...props}
        initValue={props.initValue}
        value={localValue}
        onChange={(v: any) => {
          props?.onChange?.(v);
        }}
      />
    </div>
  );
};

export default ReactQuillInput;
