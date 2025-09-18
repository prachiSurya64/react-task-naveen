import React, { useEffect } from "react";
import { Form, Input, Button, Select, DatePicker } from "antd";
import { useForm, Controller } from "react-hook-form";
import dayjs from "dayjs";
import { GENRE_OPTIONS, STATUS_OPTIONS } from "../../constants/options";

// const GENRE_OPTIONS = [
//   { label: "Fiction", value: "Fiction" },
//   { label: "Dystopian", value: "Dystopian" },
//   { label: "Classic", value: "Classic" },
//   { label: "Science", value: "Science" },
//   { label: "History", value: "History" },
//   { label: "Biography", value: "Biography" },
// ];

export default function BookForm({ initial, onSubmit, onCancel }) {
  const { control, handleSubmit, reset } = useForm({
      defaultValues: initial || {
      title: "",
      author: "",
      genre: "",
      year: "",
      status: "Available",
    },
  });

  useEffect(() => {
    reset(
      initial || {
        title: "",
        author: "",
        genre: "",
        year: "",
        status: "Available",
      }
    );
  }, [initial, reset]);

  return (
    <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
      {/* Title */}
      <Controller
        name="title"
        control={control}
        rules={{ required: "Title is required" }}
        render={({ field }) => (
          <Form.Item label="Title" required>
            <Input {...field} placeholder="Enter book title" />
          </Form.Item>
        )}
      />

      {/* Author */}
      <Controller
        name="author"
        control={control}
        rules={{ required: "Author is required" }}
        render={({ field }) => (
          <Form.Item label="Author" required>
            <Input {...field} placeholder="Enter author's name" />
          </Form.Item>
        )}
      />

      {/* Genre as Select */}
      <Controller
        name="genre"
        control={control}
        rules={{ required: "Genre is required" }}
        render={({ field }) => (
          <Form.Item label="Genre" required>
            <Select
              {...field}
              placeholder="Select genre"
              options={GENRE_OPTIONS}
              value={field.value || undefined}
              onChange={field.onChange}
              allowClear
            />
          </Form.Item>
        )}
      />

      {/* Year */}
     <Controller
        name="year"
        control={control}
        rules={{ required: "Year is required" }}
        render={({ field }) => (
          <Form.Item label="Published Year" required>
            <DatePicker
              picker="year"
              value={field.value ? dayjs(field.value, "YYYY") : null}
              onChange={(date) =>
                field.onChange(date ? date.year().toString() : "")
              }
              style={{ width: "100%" }}
              placeholder="Select year"
            />
          </Form.Item>
        )}
      />

      {/* Status */}
      <Controller
        name="status"
        control={control}
        render={({ field }) => (
          <Form.Item label="Status">
            <Select
              value={field.value}
              onChange={field.onChange}
//               options={[
//                 { label: "Available", value: "Available" },
//                 { label: "Issued", value: "Issued" },
//               ]}
options={STATUS_OPTIONS}
            />
          </Form.Item>
        )}
      />

      {/* Buttons */}
      <Form.Item>
        <Button htmlType="submit" type="primary" style={{ marginRight: 8 }}>
          Save
        </Button>
        <Button onClick={onCancel}>Cancel</Button>
      </Form.Item>
    </Form>
  );
}
