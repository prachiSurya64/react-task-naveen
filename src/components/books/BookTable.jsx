import React, { useMemo, useState, useEffect } from "react";
import { Input, Button, Modal, Popconfirm, Space, Table } from "antd";
import { DeleteOutlined, EditFilled, PlusOutlined } from "@ant-design/icons";
import { useBooks } from "../../hooks/useBooks";
import Skeletons from "../../utils/Skeletons";
import BookForm from "../books/BookForms";
import useNotification from "../../utils/Notification";

const { Search } = Input;

export default function BookTable() {
  const { data, isLoading, error, create, update, remove } = useBooks();
  const books = data || [];

  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);

  const [searchText, setSearchText] = useState("");      
  const [debouncedSearch, setDebouncedSearch] = useState(""); 
  const [editing, setEditing] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const { contextHolder, notify } = useNotification();

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 500);

    return () => clearTimeout(handler); 
  }, [searchText]);

  const filteredBooks = useMemo(() => {
    const search = debouncedSearch.trim().toLowerCase();
    return books.filter((book) => {
      if (
        search &&
        !book.title.toLowerCase().includes(search) &&
        !book.author.toLowerCase().includes(search)
      )
        return false;
      return true;
    });
  }, [books, debouncedSearch]);

  const genres = useMemo(
    () => Array.from(new Set(books.map((b) => b.genre))).filter(Boolean),
    [books]
  );
  const statuses = useMemo(
    () => Array.from(new Set(books.map((b) => b.status))).filter(Boolean),
    [books]
  );

  const handleAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const handleEdit = (record) => {
    const { id, title, author, genre, year, status } = record;
    setEditing({ title, author, genre, year, status });
    setEditingId(id);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await remove.mutateAsync(id);
      notify("success", "Book Deleted", "Book has been removed successfully!");
    } catch (err) {
      notify("error", "Failed to Delete", err.message);
    }
  };

  const handleSubmit = async (values) => {
    try {
      if (editing) {
        await update.mutateAsync({ id: editingId, book: values });
        notify("success", "Book Updated", "Your book data updated successfully!");
      } else {
        await create.mutateAsync(values);
        notify("success", "Book Created", "New book added to the list!");
      }
      setModalOpen(false);
      setEditingId(null);
    } catch (err) {
      notify("error", "Save Failed", "Something went wrong.");
    }
  };

  const columns = [
    {
      title: "S.No",
      key: "serial",
      width: 60,
      fixed: "left",
      render: (_, __, index) => (page - 1) * pageSize + index + 1,
    },
    { title: "Title", dataIndex: "title", key: "title", ellipsis: true },
    { title: "Author", dataIndex: "author", key: "author", ellipsis: true },
    {
      title: "Genre",
      dataIndex: "genre",
      key: "genre",
      filters: genres.map((g) => ({ text: g, value: g })),
      onFilter: (value, record) => record.genre === value,
    },
    {
      title: "Year",
      dataIndex: "year",
      key: "year",
      width: 100,
      sorter: (a, b) => a.year - b.year,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
      filters: statuses.map((s) => ({ text: s, value: s })),
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      align: "center",
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => handleEdit(record)}>
            <EditFilled />
          </Button>
          <Popconfirm
            title="Delete this book?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" danger>
              <DeleteOutlined />
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (error)
    return (
      <div style={{ color: "red", textAlign: "center", backgroundColor: "#75c9bbff" }}>
        Error: Free API Limit Cross
      </div>
    );

  return (
    <div className="book-table-container">
      {contextHolder}

      <Space className="book-table-filters" wrap>
        <Search
          placeholder="Search by title or author"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
          style={{ width: 220 }}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Add Book
        </Button>
      </Space>

      {isLoading ? (
        <Skeletons />
      ) : (
        <Table
          columns={columns}
          dataSource={filteredBooks.map((b) => ({ ...b, key: b.id }))}
          pagination={{ current: page, pageSize, onChange: setPage }}
          bordered
          scroll={{ x: true }}
          size="small"
          rowClassName={() => "book-table-row"}
        />
      )}

      <Modal
        title={editing ? "Edit Book" : "Add Book"}
        open={isModalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        destroyOnHidden
        style={{ top: 20 }}
      >
        <BookForm
          initial={editing}
          onCancel={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        />
      </Modal>
    </div>
  );
}
