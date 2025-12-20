async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:3000/api/update/${id}`,
        user
      );
      toast.success(response.data.msg, { position: "top-right" });
      navigate("/");
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error(error.response?.data?.msg || "Failed to update user.", {
        position: "top-right",
      });
    }
  };