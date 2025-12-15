import { Button, Form, Input } from "antd";
import React from "react";

function AntdForm() {
    const onSubmit = (values) => {
        console.log("Form values:", values);
    };

    return (
        <div
            style={{
                width: "350px",
                padding: "20px",
                background: "white",
                borderRadius: "10px",
            }}
        >
            <Form layout="vertical" onFinish={onSubmit}>
                <Form.Item
                    label="Username"
                    name="username"
                    rules={[
                        { required: true, message: "Введите имя пользователя!" },
                        { min: 3, message: "Имя должно быть минимум 3 символа" },
                    ]}
                >
                    <Input placeholder="Username" />
                </Form.Item>

                <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                        { required: true, message: "Введите Email!" },
                        {
                            pattern: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
                            message: "Некорректный адрес электронной почты!",
                        },
                    ]}
                >
                    <Input placeholder="Email" />
                </Form.Item>

                <Form.Item
                    label="Password"
                    name="password"
                    rules={[
                        { required: true, message: "Введите пароль!" },
                        { min: 8, message: "Пароль должен быть минимум 8 символов" }, // проверка длины
                        {
                            pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])/,
                            message: "Пароль должен содержать заглавную, строчную, цифру и спецсимвол",
                        },
                    ]}
                >
                    <Input.Password placeholder="Password" />
                </Form.Item>

                <Form.Item
                    label="Confirm password"
                    name="password_confirmation"
                    dependencies={["password"]}
                    hasFeedback
                    rules={[
                        { required: true, message: "Подтвердите пароль!" },
                        ({ getFieldValue }) => ({
                            validator(_, value) {
                                if (!value || getFieldValue("password") === value) {
                                    return Promise.resolve();
                                }
                                return Promise.reject("Пароли не совпадают!");
                            },
                        }),
                    ]}
                >
                    <Input.Password />
                </Form.Item>

                <Form.Item>
                    <Button type="primary" htmlType="submit" block>
                        Submit
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
}

export default AntdForm;
