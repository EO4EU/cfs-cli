import React from 'react';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Row, Button, Card, Col, Form, Input, Divider, Avatar} from 'antd';
import logo from './../eo4eu_mini.png';


function Login() {

    return (
        <Card bordered={false}>
            {/*cover={*/}
            {/*    <div style={{ backgroundColor: 'rgb(2 46 72)' }}>*/}
            {/*        <Row justify="center">*/}
            {/*            <Col span={6}>*/}
            {/*                <img src={logo} alt="logo" />*/}
            {/*            </Col>*/}
            {/*        </Row>*/}
            {/*    </div>}>*/}
            <Divider>
                <Avatar src={<img src={logo} alt="avatar" />} />
            </Divider>
            <Form
                name="normal_login"
                className="login-form"
                initialValues={{
                    remember: true,
                }}
            >
                <Form.Item
                    name="username"
                    label="Username"
                    rules={[
                        {
                            required: true,
                            message: 'Please input your Username!',
                        },
                    ]}
                >
                    <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder="Please enter a username" />
                </Form.Item>
                <Form.Item
                    name="password"
                    label="Password"
                    rules={[{ required: true, message: 'Please input your Password!' }]}
                >
                    <Input
                        prefix={<LockOutlined className="site-form-item-icon" />}
                        type="password"
                        placeholder="Please enter a password"
                    />
                </Form.Item>
                <Form.Item>
                        <Row justify="center">
                            <Col span={5}>
                                <Button type="primary" htmlType="submit" className="login-form-button">
                                    Sign In
                                </Button>
                            </Col>
                        </Row>
                    
                </Form.Item>
            </Form>
        </Card>
        )
}

export default Login;